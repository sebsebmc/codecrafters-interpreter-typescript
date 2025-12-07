import lex from './lexer.js'
import {Token, TokenType} from './token.js'

class AstTree {
    left: AstTree | null;
    right: AstTree | null;
    data: Token;

    constructor(left: AstTree | null, right: AstTree | null, data: Token) {
        this.left = left;
        this.right = right;
        this.data = data;
    }

    print() {
        if(this.left) {
            this.left.print();
        }
        console.log(this.data.printValue());
        if(this.right){
            this.right.print();
        }
    }
}

export function parse(ts : Token[]): AstTree {
    let token = ts.shift();
    if(token) {
        return new AstTree(null, null, token);
    }
    return new AstTree(null, null, new Token(TokenType.EOF, ""));
}