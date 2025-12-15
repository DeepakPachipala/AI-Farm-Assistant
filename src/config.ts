export const config = {
  weatherApiKey: import.meta.env.VITE_OPENWEATHER_KEY as string | undefined,
  anthropicKey: import.meta.env.VITE_ANTHROPIC_KEY as string | undefined,
};

export const hasWeatherKey = Boolean(config.weatherApiKey);
export const hasAnthropicKey = Boolean(config.anthropicKey);

