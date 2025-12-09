import fs from "fs";

import lex from "./lexer.js";
import { exit } from "process";
import { Parser } from "./parser.js";

const args: string[] = process.argv.slice(2); // Skip the first two arguments (node path and script path)

if (args.length < 2) {
  console.error("Usage: ./your_program.sh tokenize <filename>");
  process.exit(1);
}

const command: string = args[0];

switch(command) {
  case "tokenize":
    tokenizeCommand(args[1]);
    break;
  case "parse":
    parseCommand(args[1]);
    break;
  default:
    console.error(`Usage: Unknown command: ${command}`);
    process.exit(1);
}

function tokenizeCommand(filename: string) {
  const fileContent: string = fs.readFileSync(filename, "utf8");

  if (fileContent.length !== 0) {
    let {tokens, errors}  = lex(fileContent);
    for(const t of tokens) {
      t.print();
    }
    if(errors){
      exit(65);
    }
  } else {
    console.log("EOF  null")
  }
}

function parseCommand(filename:string) {
  const fileContent: string = fs.readFileSync(filename, "utf8");

  if (fileContent.length !== 0) {
    let {tokens, errors}  = lex(fileContent);
    if(errors) {
      exit(65);
    }
    let parser = new Parser(tokens);
    try {
      let tree = parser.parse();
      console.log(tree?.print());
    } catch (error) {
      console.error((error as Error).message)
      exit(65);
    }
  }
  
}