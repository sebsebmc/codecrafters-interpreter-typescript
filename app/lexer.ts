import {Token, TokenType} from './token.js'

export default function lex(input:string): Token[] {
    let tokens = [];
    for(const c of input) {
        switch (c) {
            case '(':
                tokens.push(new Token(TokenType.LEFT_PAREN, "("));
                break;
            case ')':
                tokens.push(new Token(TokenType.RIGHT_PAREN, ")"));
                break;
            case '{':
                tokens.push(new Token(TokenType.LEFT_BRACE, "{"));
                break;
            case '}':
                tokens.push(new Token(TokenType.RIGHT_BRACE, "}"));
                break;
            case '*':
                tokens.push(new Token(TokenType.STAR, "*"));
                break;
            case ',':
                tokens.push(new Token(TokenType.COMMA, ","));
                break;
            case '.':
                tokens.push(new Token(TokenType.DOT, "."));
                break;
            case '-':
                tokens.push(new Token(TokenType.MINUS, '-'));
                break;
            case '+':
                tokens.push(new Token(TokenType.PLUS, '+'));
                break;
            case ';':
                tokens.push(new Token(TokenType.SEMICOLON, ';'));
                break;
            default:
                break;
        }
    }
    tokens.push(new Token(TokenType.EOF, ""));
    return tokens;
}