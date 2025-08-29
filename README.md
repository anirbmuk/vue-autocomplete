# Vue Autocomplete with AbortController

A Vue.js demo project showing how to implement an autocomplete component with request cancellation using AbortController and debouncing.

## Features

- Autocomplete search with API integration
- Request cancellation using AbortController
- 300ms debouncing to optimize API calls
- Vue 3 Composition API implementation

## Technical Overview

This project demonstrates:
- How to properly cancel pending HTTP requests when new requests are made
- Implementation of debounce pattern to reduce API calls
- Proper cleanup of AbortController signals
- Error handling for aborted requests

## Usage

```bash
# Install dependencies
yarn install

# Run development server
yarn dev
```

## Implementation Details

The autocomplete component uses:
- `AbortController` to cancel in-flight requests
- 300ms debounce timeout to optimize performance
- Cleanup of abort signals on component unmount

## License

MIT