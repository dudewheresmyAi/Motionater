/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
Config.setAudioCodec("aac");
// WebGL: "swangle" (SwiftShader) works everywhere incl. headless CI; use "angle"
// on a GPU workstation for much faster renders.
Config.setChromiumOpenGlRenderer("swangle");
Config.setConcurrency(2);
