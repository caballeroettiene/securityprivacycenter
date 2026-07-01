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

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   config: () => (/* binding */ config),\n/* harmony export */   middleware: () => (/* binding */ middleware)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(middleware)/./node_modules/next/dist/esm/api/server.js\");\n\nfunction middleware(request) {\n    // Only protect /admin/redirect\n    if (request.nextUrl.pathname === \"/admin/redirect\") {\n        const adminKey = request.cookies.get(\"admin_key\")?.value;\n        const validKey = process.env.ADMIN_ACCESS_KEY;\n        if (!adminKey || adminKey !== validKey) {\n            return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.redirect(new URL(\"/admin/login\", request.url));\n        }\n    }\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.next();\n}\nconst config = {\n    matcher: [\n        \"/admin/redirect\"\n    ]\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKG1pZGRsZXdhcmUpLy4vc3JjL21pZGRsZXdhcmUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQTJDO0FBR3BDLFNBQVNDLFdBQVdDLE9BQW9CO0lBQzdDLCtCQUErQjtJQUMvQixJQUFJQSxRQUFRQyxPQUFPLENBQUNDLFFBQVEsS0FBSyxtQkFBbUI7UUFDbEQsTUFBTUMsV0FBV0gsUUFBUUksT0FBTyxDQUFDQyxHQUFHLENBQUMsY0FBY0M7UUFDbkQsTUFBTUMsV0FBV0MsUUFBUUMsR0FBRyxDQUFDQyxnQkFBZ0I7UUFFN0MsSUFBSSxDQUFDUCxZQUFZQSxhQUFhSSxVQUFVO1lBQ3RDLE9BQU9ULHFEQUFZQSxDQUFDYSxRQUFRLENBQUMsSUFBSUMsSUFBSSxnQkFBZ0JaLFFBQVFhLEdBQUc7UUFDbEU7SUFDRjtJQUVBLE9BQU9mLHFEQUFZQSxDQUFDZ0IsSUFBSTtBQUMxQjtBQUVPLE1BQU1DLFNBQVM7SUFDcEJDLFNBQVM7UUFBQztLQUFrQjtBQUM5QixFQUFFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vX05fRS8uL3NyYy9taWRkbGV3YXJlLnRzP2QxOTkiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dFJlc3BvbnNlIH0gZnJvbSAnbmV4dC9zZXJ2ZXInO1xuaW1wb3J0IHR5cGUgeyBOZXh0UmVxdWVzdCB9IGZyb20gJ25leHQvc2VydmVyJztcblxuZXhwb3J0IGZ1bmN0aW9uIG1pZGRsZXdhcmUocmVxdWVzdDogTmV4dFJlcXVlc3QpIHtcbiAgLy8gT25seSBwcm90ZWN0IC9hZG1pbi9yZWRpcmVjdFxuICBpZiAocmVxdWVzdC5uZXh0VXJsLnBhdGhuYW1lID09PSAnL2FkbWluL3JlZGlyZWN0Jykge1xuICAgIGNvbnN0IGFkbWluS2V5ID0gcmVxdWVzdC5jb29raWVzLmdldCgnYWRtaW5fa2V5Jyk/LnZhbHVlO1xuICAgIGNvbnN0IHZhbGlkS2V5ID0gcHJvY2Vzcy5lbnYuQURNSU5fQUNDRVNTX0tFWTtcblxuICAgIGlmICghYWRtaW5LZXkgfHwgYWRtaW5LZXkgIT09IHZhbGlkS2V5KSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLnJlZGlyZWN0KG5ldyBVUkwoJy9hZG1pbi9sb2dpbicsIHJlcXVlc3QudXJsKSk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIE5leHRSZXNwb25zZS5uZXh0KCk7XG59XG5cbmV4cG9ydCBjb25zdCBjb25maWcgPSB7XG4gIG1hdGNoZXI6IFsnL2FkbWluL3JlZGlyZWN0J10sXG59O1xuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsIm1pZGRsZXdhcmUiLCJyZXF1ZXN0IiwibmV4dFVybCIsInBhdGhuYW1lIiwiYWRtaW5LZXkiLCJjb29raWVzIiwiZ2V0IiwidmFsdWUiLCJ2YWxpZEtleSIsInByb2Nlc3MiLCJlbnYiLCJBRE1JTl9BQ0NFU1NfS0VZIiwicmVkaXJlY3QiLCJVUkwiLCJ1cmwiLCJuZXh0IiwiY29uZmlnIiwibWF0Y2hlciJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(middleware)/./src/middleware.ts\n");

/***/ })

});