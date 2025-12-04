import Token from './token.js'

export default function lex(input:string): Token[] {
    let tokens = [];
    for(const c of input) {
        switch (c) {
            case '(':
                tokens.push(new Token("LEFT_PAREN", "("));
                break;
            case ')':
                tokens.push(new Token("RIGHT_PAREN", ")"));
                break;
            case '{':
                tokens.push(new Token("LEFT_BRACE", "{"));
                break;
            case '}':
                tokens.push(new Token("RIGHT_BRACE", "}"));
                break;
            default:
                break;
        }
    }
    tokens.push(new Token("EOF", ""));
    return tokens;
}

