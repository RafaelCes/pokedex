import { State } from "./state.js";

export function cleanInput(input: string): string[] {
   return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export async function startREPL(state: State){
    const { readline, commands } = state;
    readline.prompt();
    readline.on('line', async (line: string) => {
        const args = cleanInput(line)
        if (args.length === 0) {
            readline.prompt();
            return;
        }
        const firstword = args.shift() as string
        const command = commands[firstword];
        if(!command){
            console.log(`Unknown command: "${firstword}". Type "help" for a list of commands.`);
            readline.prompt();
            return;
        }

        try {
            command.callback(state, ...args);
        } catch (e) {
            console.log(e);
        }
        });
       
    
       
   
}