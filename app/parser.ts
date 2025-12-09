import lex from "./lexer.js";
import { Token, TokenType } from "./token.js";

interface ExpressionPrinter {
  print(): string;
}

interface LiteralExpression extends ExpressionPrinter {
  kind: "literal";
  val: number | string | "true" | "false" | "nil";
}

interface GroupingExpression extends ExpressionPrinter {
  kind: "group";
  inner: Expression;
}

interface UnaryExpression extends ExpressionPrinter {
  kind: "unary";
  op: "-" | "!";
  val: Expression;
}

interface BinaryExpression extends ExpressionPrinter {
  kind: "binary";
  left: Expression;
  op: Operator;
  right: Expression;
}

type Expression =
  | LiteralExpression
  | GroupingExpression
  | UnaryExpression
  | BinaryExpression;

type Operator = "==" | "!=" | "<" | "<=" | ">" | ">=" | "+" | "-" | "*" | "/";

export class Parser {
  tokens: Token[];
  pos: number;

  constructor(ts: Token[]) {
    this.tokens = ts.filter((t) => t.kind != TokenType.NULL);
    this.pos = 0;
  }

  private peek(): Token | undefined {
    if (this.pos >= this.tokens.length) {
      return undefined;
    }
    return this.tokens[this.pos];
  }

  private equality(): Expression {
    let c = this.comparison();
    while(this.tokens[this.pos].kind == TokenType.BANG_EQUAL ||
      this.tokens[this.pos].kind == TokenType.EQUAL_EQUAL) {
        let op = this.tokens[this.pos].val;
        this.pos += 1;
        let right = this.comparison();
        let repr = c.print();
        c = {
          kind: "binary",
          op: op as Operator,
          left: c,
          right: right,
          print: () => `(${op} ${repr} ${right.print()})`
        }
    }
    return c;
  }

  // comparison -> term ( ( ">" | ">=" | "<" | "<=" ) term )* ;
  private comparison():Expression {
    let t = this.term();
    let cur = this.tokens[this.pos];
    while(cur.kind == TokenType.GREATER || cur.kind == TokenType.GREATER_EQUAL
      || cur.kind == TokenType.LESS || cur.kind== TokenType.LESS_EQUAL) {
        let op = this.tokens[this.pos].val;
        this.pos += 1;
        let right = this.term();
        let repr = t.print();
        t = {
          kind: "binary",
          op: op as Operator,
          left: t,
          right: right,
          print: () => `(${op} ${repr} ${right.print()})`
        }
        cur = this.tokens[this.pos];
      }
      return t;
  }

  // term -> factor ( ( "-" | "+" ) factor )* ;
  private term(): Expression {
    let f = this.factor();
    while (this.tokens[this.pos].kind == TokenType.PLUS ||
      this.tokens[this.pos].kind == TokenType.MINUS) {
        let op = this.tokens[this.pos].val;
        this.pos += 1;
        let right = this.factor();
        let repr = f.print();
        f = {
          kind:"binary",
          op: op as Operator,
          left: f,
          right: right,
          print: () => `(${op} ${repr} ${right.print()})`
        }
    }
    return f;
  }

  private unary(): Expression {
    if (this.tokens[this.pos].kind == TokenType.BANG) {
      this.pos += 1;
      const inner = this.unary();
      return {
        kind: "unary",
        op: "!",
        val: inner!,
        print: () => "(! " + inner?.print() + ")",
      };
    } else if (this.tokens[this.pos].kind == TokenType.MINUS) {
      this.pos += 1;
      const inner = this.unary();
      return {
        kind: "unary",
        op: "-",
        val: inner!,
        print: () => "(- " + inner?.print() + ")",
      };
    }

    return this.primary();
  }

  // primary expressions are literals or parenthesis
  private primary(): Expression {
    const t = this.tokens[this.pos];
    switch (t.kind) {
      case TokenType.NUMBER:
      case TokenType.STRING:
      case TokenType.TRUE:
      case TokenType.FALSE:
      case TokenType.NIL:
        this.pos += 1;
        return { kind: "literal", val: t.val, print: () => t.printValue() };
      case TokenType.LEFT_PAREN: {
        this.pos += 1;
        const inner = this.parse();
        if (
          this.pos + 1 < this.tokens.length &&
          this.tokens[this.pos].kind == TokenType.RIGHT_PAREN
        ) {
          this.pos += 1;
          return {
            kind: "group",
            inner: inner!,
            print: () => "(group " + inner?.print() + ")",
          };
        }
      }
    }
    throw new Error(`${JSON.stringify(this.tokens[this.pos])} expected expression`);
  }

  private factor(): Expression {
    let u = this.unary();
    while (
      this.tokens[this.pos].kind == TokenType.SLASH ||
      this.tokens[this.pos].kind == TokenType.STAR
    ) {
      let operator = this.tokens[this.pos].val;
      this.pos += 1;
      let u2 = this.unary();
      let repr = u.print();
      u = {
        kind: "binary",
        op: operator as Operator,
        left: u,
        right: u2,
        print: () => `(${operator} ${repr} ${u2?.print()})`,
      };
    }
    return u;
  }

  parse(): Expression | undefined {
    let stack: Expression[] = [];

    let e = this.equality();
    if(e) {
      return e;
    }

    let c = this.comparison();
    if(c){
      return c;
    }

    let t = this.term();
    if(t) {
      return t;
    }
    
    let f = this.factor();
    if (f) {
      return f;
    }
    
    let u = this.unary();
    if (u) {
      return u;
    }

    let p = this.primary();
    if (p) {
      return p;
    }

  }
}
