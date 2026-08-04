import { Command } from "commander";
import { initProject } from "./commands/init.js";
import { doctor } from "./commands/doctor.js";

const program = new Command();
program.name("munafa").description("Munafa CLI — scaffold personalized discount agents").version("0.1.0");

program
  .command("init")
  .argument("<dir>", "project directory")
  .description("Scaffold a self-hosted Munafa project")
  .action((dir: string) => initProject(dir));

program.command("doctor").description("Check local Munafa setup").action(async () => {
  await doctor();
});

program.parse();
