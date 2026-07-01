"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
self["webpackHotUpdate_N_E"]("src/middleware",{

/***/ "(middleware)/./src/middleware.ts":
/*!***************************!*\
  !*** ./src/middleware.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   config: () => (/* binding */ config),\n/* harmony export */   middleware: () => (/* binding */ middleware)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(middleware)/./node_modules/next/dist/esm/api/server.js\");\n\nfunction middleware(request) {\n    // Only protect /admin/redirect\n    if (request.nextUrl.pathname === \"/admin/redirect\") {\n        const adminKey = request.cookies.get(\"admin_key\")?.value;\n        const validKey = \"your-secret-key-here\";\n        if (!adminKey || adminKey !== validKey) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.redirect(new URL(\"/admin/login\", request.url));\n        }\n    }\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.next();\n}\nconst config = {\n    matcher: [\n        \"/admin/redirect\"\n    ]\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKG1pZGRsZXdhcmUpLy4vc3JjL21pZGRsZXdhcmUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQTJDO0FBR3BDLFNBQVNDLFdBQVdDLE9BQW9CO0lBQzdDLCtCQUErQjtJQUMvQixJQUFJQSxRQUFRQyxPQUFPLENBQUNDLFFBQVEsS0FBSyxtQkFBbUI7UUFDbEQsTUFBTUMsV0FBV0gsUUFBUUksT0FBTyxDQUFDQyxHQUFHLENBQUMsY0FBY0M7UUFDbkQsTUFBTUMsV0FBV0Msc0JBQWlDO1FBRWxELElBQUksQ0FBQ0wsWUFBWUEsYUFBYUksVUFBVTtZQUN0QyxPQUFPVCxxREFBWUEsQ0FBQ2EsUUFBUSxDQUFDLElBQUlDLElBQUksZ0JBQWdCWixRQUFRYSxHQUFHO1FBQ2xFO0lBQ0Y7SUFFQSxPQUFPZixxREFBWUEsQ0FBQ2dCLElBQUk7QUFDMUI7QUFFTyxNQUFNQyxTQUFTO0lBQ3BCQyxTQUFTO1FBQUM7S0FBa0I7QUFDOUIsRUFBRSIsInNvdXJjZXMiOlsid2VicGFjazovL19OX0UvLi9zcmMvbWlkZGxld2FyZS50cz9kMTk5Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5leHRSZXNwb25zZSB9IGZyb20gJ25leHQvc2VydmVyJztcbmltcG9ydCB0eXBlIHsgTmV4dFJlcXVlc3QgfSBmcm9tICduZXh0L3NlcnZlcic7XG5cbmV4cG9ydCBmdW5jdGlvbiBtaWRkbGV3YXJlKHJlcXVlc3Q6IE5leHRSZXF1ZXN0KSB7XG4gIC8vIE9ubHkgcHJvdGVjdCAvYWRtaW4vcmVkaXJlY3RcbiAgaWYgKHJlcXVlc3QubmV4dFVybC5wYXRobmFtZSA9PT0gJy9hZG1pbi9yZWRpcmVjdCcpIHtcbiAgICBjb25zdCBhZG1pbktleSA9IHJlcXVlc3QuY29va2llcy5nZXQoJ2FkbWluX2tleScpPy52YWx1ZTtcbiAgICBjb25zdCB2YWxpZEtleSA9IHByb2Nlc3MuZW52Lk5FWFRfUFVCTElDX0FETUlOX0tFWTtcblxuICAgIGlmICghYWRtaW5LZXkgfHwgYWRtaW5LZXkgIT09IHZhbGlkS2V5KSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLnJlZGlyZWN0KG5ldyBVUkwoJy9hZG1pbi9sb2dpbicsIHJlcXVlc3QudXJsKSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIE5leHRSZXNwb25zZS5uZXh0KCk7XG59XG5cbmV4cG9ydCBjb25zdCBjb25maWcgPSB7XG4gIG1hdGNoZXI6IFsnL2FkbWluL3JlZGlyZWN0J10sXG59O1xuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsIm1pZGRsZXdhcmUiLCJyZXF1ZXN0IiwibmV4dFVybCIsInBhdGhuYW1lIiwiYWRtaW5LZXkiLCJjb29raWVzIiwiZ2V0IiwidmFsdWUiLCJ2YWxpZEtleSIsInByb2Nlc3MiLCJlbnYiLCJORVhUX1BVQkxJQ19BRE1JTl9LRVkiLCJyZWRpcmVjdCIsIlVSTCIsInVybCIsIm5leHQiLCJjb25maWciLCJtYXRjaGVyIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(middleware)/./src/middleware.ts\n");

/***/ })

});