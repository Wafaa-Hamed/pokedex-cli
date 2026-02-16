export interface REPLInterfaceOptions {
  input: NodeJS.ReadableStream;    
  output: NodeJS.WritableStream; 
  prompt: string;               
}
export type CLICommand = {
  name: string;
  description: string;
  callback: (commands: Record<string, CLICommand>) => void;
};
