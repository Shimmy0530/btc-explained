import React from "react";
import { Composition } from "remotion";
import { Scene01Network } from "./compositions/Scene01-Network";
import { Scene02Wallets } from "./compositions/Scene02-Wallets";
import { Scene03Transaction } from "./compositions/Scene03-Transaction";
import { Scene04Broadcast } from "./compositions/Scene04-Broadcast";
import { Scene05Blockchain } from "./compositions/Scene05-Blockchain";
import { Scene06Confirmations } from "./compositions/Scene06-Confirmations";
import { Scene07Investigation } from "./compositions/Scene07-Investigation";
import { Scene08Takeaway } from "./compositions/Scene08-Takeaway";

const COMPOSITION_PROPS = {
  durationInFrames: 1800,
  fps: 30,
  width: 1920,
  height: 1080,
} as const;

export const Root: React.FC = () => {
  return (
    <>
      <Composition id="Scene01-Network"      component={Scene01Network}      {...COMPOSITION_PROPS} />
      <Composition id="Scene02-Wallets"      component={Scene02Wallets}      {...COMPOSITION_PROPS} />
      <Composition id="Scene03-Transaction"  component={Scene03Transaction}  {...COMPOSITION_PROPS} />
      <Composition id="Scene04-Broadcast"    component={Scene04Broadcast}    {...COMPOSITION_PROPS} />
      <Composition id="Scene05-Blockchain"   component={Scene05Blockchain}   {...COMPOSITION_PROPS} />
      <Composition id="Scene06-Confirmations" component={Scene06Confirmations} {...COMPOSITION_PROPS} />
      <Composition id="Scene07-Investigation" component={Scene07Investigation} {...COMPOSITION_PROPS} />
      <Composition id="Scene08-Takeaway"     component={Scene08Takeaway}     {...COMPOSITION_PROPS} />
    </>
  );
};
