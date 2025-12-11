import streamDeck, { LogLevel } from "@elgato/streamdeck";

import { SourceLynx } from "./actions/source-lynx";
import { SourceEagleEye } from "./actions/source-eagleeye";
import { SourceFlash } from "./actions/source-flash";
import { SourceHytek } from "./actions/source-hytek";
import { SourceMeetPro } from "./actions/source-meetpro";
import { SourceBlank } from "./actions/source-blank";
import { StyleAbbrev } from "./actions/style-abbrev";
import { StyleBig } from "./actions/style-big";
import { StyleImage } from "./actions/style-image";
import { StyleSwitch } from "./actions/style-switch";
import { StyleTwoLine } from "./actions/style-twoline";
import { StreamingHideAll } from "./actions/streaming-hideall";
import { StreamingLarge } from "./actions/streaming-large";
import { StreamingSmallTime } from "./actions/streaming-smalltime";
import { StreamingHideTime } from "./actions/streaming-hidetime";
import { StreamingHideResults } from "./actions/streaming-hideresults";

// Optional: more verbose logging while testing
streamDeck.logger.setLevel(LogLevel.TRACE);

// Register actions
streamDeck.actions.registerAction(new SourceLynx());
streamDeck.actions.registerAction(new SourceEagleEye());
streamDeck.actions.registerAction(new SourceFlash());
streamDeck.actions.registerAction(new SourceHytek());
streamDeck.actions.registerAction(new SourceMeetPro());
streamDeck.actions.registerAction(new SourceBlank());
streamDeck.actions.registerAction(new StyleAbbrev());
streamDeck.actions.registerAction(new StyleBig());
streamDeck.actions.registerAction(new StyleImage());
streamDeck.actions.registerAction(new StyleSwitch());
streamDeck.actions.registerAction(new StyleTwoLine());
streamDeck.actions.registerAction(new StreamingHideAll());
streamDeck.actions.registerAction(new StreamingLarge());
streamDeck.actions.registerAction(new StreamingSmallTime());
streamDeck.actions.registerAction(new StreamingHideTime());
streamDeck.actions.registerAction(new StreamingHideResults());



// Connect to Stream Deck
streamDeck.connect();
