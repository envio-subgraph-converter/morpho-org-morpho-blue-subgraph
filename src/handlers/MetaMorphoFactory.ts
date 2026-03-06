import { MetaMorphoFactory } from "generated";

MetaMorphoFactory.CreateMetaMorpho.contractRegister(({ event, context }) => {
  context.addMetaMorpho(event.params.metaMorpho);
});

MetaMorphoFactory.CreateMetaMorpho.handler(async ({ event, context }) => {
  // TODO: implement
});
