// Maintained fork of `request`, with the same API
declare module "@cypress/request" {
  import request from "request";
  export = request;
}
