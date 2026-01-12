export class OneCNotConfiguredError extends Error {
  constructor(message = "1C API is not configured") {
    super(message);
    this.name = "OneCNotConfiguredError";
  }
}

export class OneCUnavailableError extends Error {
  constructor(message = "1C API is unavailable") {
    super(message);
    this.name = "OneCUnavailableError";
  }
}

export class OneCInvalidResponseError extends Error {
  constructor(message = "Invalid response from 1C API") {
    super(message);
    this.name = "OneCInvalidResponseError";
  }
}

