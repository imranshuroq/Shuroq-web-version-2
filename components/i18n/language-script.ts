/**
 * The script that applies the stored language before the page paints.
 *
 * The server cannot know which language the visitor picked, because the
 * choice lives in the browser. Without this, an Arabic visitor would get a
 * frame of left-to-right English before the language swapped in. The script
 * runs in <head>, so the correct `lang` and `dir` are on <html> before the
 * first paint, and React's own state catches up with it on hydration.
 */
export const languageScript = `(function(){try{var s=localStorage.getItem("preferredLanguage");if(s==="en"||s==="ar"||s==="zh"||s==="fr"){var e=document.documentElement;e.lang=s;e.dir=s==="ar"?"rtl":"ltr";}}catch(e){}})();`;
