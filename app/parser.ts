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
    this.tokens = ts;
    this.pos = 0;
  }

  parse(): Expression | undefined {
    for (; this.pos < this.tokens.length; this.pos++) {
      const t = this.tokens[this.pos];
      switch (t.kind) {
        case TokenType.NULL:
          continue;
        case TokenType.NUMBER:
        case TokenType.STRING:
        case TokenType.TRUE:
        case TokenType.FALSE:
        case TokenType.NIL:
          return { kind: "literal", val: t.val, print: () => t.printValue() };
        case TokenType.BANG:{
          this.pos+=1;
          const inner = this.parse();
          return {kind: "unary", op: "!",val:inner!, print: () => "(! " + inner?.print()+")"}}
        case TokenType.MINUS:{
          this.pos+=1;
          const inner = this.parse();
          return {kind: "unary", op: "-", val:inner!, print: () => "(- " + inner?.print()+")"}}
        case TokenType.LEFT_PAREN: {
          this.pos+=1;
          const inner = this.parse();
          if (
            this.pos + 1 < this.tokens.length &&
            this.tokens[this.pos + 1].kind == TokenType.RIGHT_PAREN
          ) {
            return {
              kind: "group",
              inner: inner!,
              print: () => "(group " + inner?.print() + ")",
            };
          }
        }
      }
    }
  }
}
