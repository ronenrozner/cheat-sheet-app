---
title: HTTP Status Code
intro: The HTTP status codes cheat sheet. A quick reference to every HTTP status code.
tags:
  - response
  - server
  - http
---

## HTTP Status code

### 1xx. Information

**The request has been received and the process is continuing.**

- [100: Continue](https://tools.ietf.org/html/rfc7231#section-6.2.1) -Only a part of the request has been received by the server, but as long as it has not been rejected, the client should continue with the request.
- [101: Switching Protocols](https://tools.ietf.org/html/rfc7231#section-6.2.2) -The server switches protocol.
- [102: Processing](https://tools.ietf.org/html/rfc2518#section-10.1) -An interim response used to inform the client that the server has accepted the complete request, but has not yet completed it.
- [103: Early Hints](https://tools.ietf.org/html/rfc8297) -Indicates to the client that the server is likely to send a final response with the header fields included in the informational response.

### 2xx. Successful

**The action was successfully received, understood, and accepted.**

- [200: OK](https://tools.ietf.org/html/rfc7231#section-6.3.1) -The request is OK.
- [201: Created](https://tools.ietf.org/html/rfc7231#section-6.3.2) -The request is complete, and a new resource is created.
- [202: Accepted](https://tools.ietf.org/html/rfc7231#section-6.3.3) -The request is accepted for processing, but the processing is not complete.
- [203: Non-Authoritative Information](https://tools.ietf.org/html/rfc7231#section-6.3.4) -The information in the entity header is from a local or third-party copy, not from the original server.
- [204: No Content](https://tools.ietf.org/html/rfc7231#section-6.3.5) -A status code and a header are given in the response, but there is no entity-body in the reply.
- [205: Reset Content](https://tools.ietf.org/html/rfc7231#section-6.3.6) -The browser should clear the form used for this transaction for additional input.
- [206: Partial Content](https://tools.ietf.org/html/rfc7233#section-4.1) -The server is returning partial data of the size requested. Used in response to a request specifying a Range header. The server must specify the range included in the response with the Content-Range header.
- [207: Multi-Status](https://tools.ietf.org/html/rfc4918#section-11.1) -Provides status for multiple independent operations.
- [208: Already Reported](https://tools.ietf.org/html/rfc5842#section-7.1)-Used inside a DAV: propstat response element to avoid enumerating the internal members of multiple bindings to the same collection repeatedly.
- [226: IM Used](https://tools.ietf.org/html/rfc3229#section-10.4.1) -The server has fulfilled a request for the resource, and the response is a representation of the result of one or more instance-manipulations applied to the current instance.

### 3xx. Redirection

**Further action must be taken in order to complete the request.**

- [300: Multiple Choices](https://tools.ietf.org/html/rfc7231#section-6.4.1) -A link list. The user can select a link and go to that location. Maximum five addresses.
- [301: Moved Permanently](https://tools.ietf.org/html/rfc7231#section-6.4.2) -The requested page has moved to a new URL.
- [302: Found](https://tools.ietf.org/html/rfc7231#section-6.4.3) -The requested page has moved temporarily to a new URL.
- [303: See Other](https://tools.ietf.org/html/rfc7231#section-6.4.4) -The requested page can be found under a different URL.
- [304: Not Modified](https://tools.ietf.org/html/rfc7232#section-4.1) -This is the response code to an If-Modified-Since or If-None-Match header, where the URL has not been modified since the specified date.
- [305: Use Proxy](https://tools.ietf.org/html/rfc7231#section-6.4.5) -The requested URL must be accessed through the proxy mentioned in the Location header.
- [306: Unused](https://tools.ietf.org/html/rfc7231#section-6.4.6) -This code was used in a previous version. It is no longer used, but the code is reserved.
- [307: Temporary Redirect](https://tools.ietf.org/html/rfc7231#section-6.4.7) -The requested page has moved temporarily to a new URL.
- [308: Permanent Redirect](https://tools.ietf.org/html/rfc7538#section-3) -The request and all future requests should be repeated using another URI.

### 4xx. Client Error

**The request contains incorrect syntax or cannot be fulfilled.**

- [400: Bad Request](https://tools.ietf.org/html/rfc7231#section-6.5.1) -The server did not understand the request.
- [401: Unauthorized](https://tools.ietf.org/html/rfc7235#section-3.1) -The requested page needs a username and a password.
- [402: Payment Required](https://tools.ietf.org/html/rfc7231#section-6.5.2) -You can not use this code yet.
- [403: Forbidden](https://tools.ietf.org/html/rfc7231#section-6.5.3) -Access is forbidden to the requested page.
- [404: Not Found](https://tools.ietf.org/html/rfc7231#section-6.5.4) -The server can not find the requested page.
- [405: Method Not Allowed](https://tools.ietf.org/html/rfc7231#section-6.5.5) -The method specified in the request is not allowed.
- [406: Not Acceptable](https://tools.ietf.org/html/rfc7231#section-6.5.6) -The server can only generate a response that is not accepted by the client.
- [407: Proxy Authentication Required](https://tools.ietf.org/html/rfc7235#section-3.2) -You must authenticate with a proxy server before this request can be served.
- [408: Request Timeout](https://tools.ietf.org/html/rfc7231#section-6.5.7) -The request took longer than the server was prepared to wait.
- [409: Conflict](https://tools.ietf.org/html/rfc7231#section-6.5.8) -"The request could not be completed because of a conflict.
- [410: Gone](https://tools.ietf.org/html/rfc7231#section-6.5.9) -The requested page is no longer available.
- [411: Length Required](https://tools.ietf.org/html/rfc7231#section-6.5.10) -The "Content-Length" is not defined. The server will not accept the request without it.
- [412: Precondition Failed](https://tools.ietf.org/html/rfc7232#section-4.2) -The pre condition given in the request evaluated to false by the server.
- [413: Payload Too Large](https://tools.ietf.org/html/rfc7231#section-6.5.11) -The server will not accept the request, because the request entity is too large.
- [414: URI Too Long](https://tools.ietf.org/html/rfc7231#section-6.5.12) -The server will not accept the request, because the URL is too long. Occurs when you convert a "post" request to a "get" request with a long query information.
- [415: Unsupported Media Type](https://tools.ietf.org/html/rfc7231#section-6.5.13) -The server will not accept the request, because the media type is not supported.
- [416: Range Not Satisfiable](https://tools.ietf.org/html/rfc7233#section-4.4) -The requested byte range is not available and is out of bounds.
- [417: Expectation Failed](https://tools.ietf.org/html/rfc7231#section-6.5.14) -The expectation given in an Expect request-header field could not be met by this server.
- [421: Misdirected Request](https://tools.ietf.org/html/rfc7540#section-9.1.2) -The request was directed at a server that is not able to produce a response.
- [426: Upgrade Required](https://tools.ietf.org/html/rfc7231#section-6.5.15) -The server refuses to perform the request using the current protocol but might be willing to do so after the client upgrades to a different protocol.
- [428: Precondition Required](https://tools.ietf.org/html/rfc6585#section-3) -The origin server requires the request to be conditional.
- [429: Too Many Requests](https://tools.ietf.org/html/rfc6585#section-4) -The user has sent too many requests in a given amount of time.
- [431: Request Header Fields Too Large](https://tools.ietf.org/html/rfc6585#section-5) -he server is unwilling to process the request because its header fields are too large.
- [451: Unavailable For Legal Reasons](https://datatracker.ietf.org/doc/html/rfc7725#section-3) -This status code indicates that the server is denying access to the resource as a consequence of a legal demand.

### 5xx. Server Error

**The server failed to fulfill an apparently valid request.**

- [500: Internal Server Error](https://tools.ietf.org/html/rfc7231#section-6.6.1) -The request was not completed. The server met an unexpected condition.
- [501: Not Implemented](https://tools.ietf.org/html/rfc7231#section-6.6.2) -The request was not completed. The server did not support the functionality required.
- [502: Bad Gateway](https://tools.ietf.org/html/rfc7231#section-6.6.3) -The request was not completed. The server received an invalid response from the upstream server.
- [503: Service Unavailable](https://tools.ietf.org/html/rfc7231#section-6.6.4) -The request was not completed. The server is temporarily overloading or down.
- [504: Gateway Timeout](https://tools.ietf.org/html/rfc7231#section-6.6.5) -The gateway has timed out.
- [505: HTTP Version Not Supported](https://tools.ietf.org/html/rfc7231#section-6.6.6) -The server does not support the "http protocol" version.
- [506: Variant Also Negotiates](https://tools.ietf.org/html/rfc2295#section-8.1) -Transparent content negotiation for the request results in a circular reference.
- [507: Insufficient Storage](https://tools.ietf.org/html/rfc4918#section-11.5) -The server is unable to store the representation needed to complete the request.
- [508: Loop Detected](https://tools.ietf.org/html/rfc5842#section-7.2) -The server detected an infinite loop while processing the request.
- [510: Not Extended](https://tools.ietf.org/html/rfc2774#section-7) -Further extensions to the request are required for the server to fulfill it.
- [511: Network Authentication Required](https://tools.ietf.org/html/rfc6585#section-6) -The client needs to authenticate to gain network access.
