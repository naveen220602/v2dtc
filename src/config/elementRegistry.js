export const ELEMENT_REGISTRY = {
    root: {
        type: "root",
        sizingBehavior: "fill",
        tag: "div",
        name: "Page Root",
        icon: "📄",
        category: "layout",
        canHaveChildren: true,
        isVoid: false,
        defaultContent: "",
        defaultWidth: "100%",
        defaultHeight: "100%",
        display: "block",
        defaultClasses: "block w-full flex-1",
    },
    button: {

        type: "button",

        sizingBehavior: "intrinsic",

        tag: "button",

        name: "Button",

        icon: "🔘",

        category: "basic",

        canHaveChildren: false,

        isVoid: false,

        defaultContent: "Button",

        defaultWidth: 120,

        defaultHeight: 40,

        display: "inline-block",

        defaultClasses: "px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 inline-block",

    },

    text: {

        type: "text",

        sizingBehavior: "intrinsic",

        tag: "p",

        name: "Text",

        icon: "📝",

        category: "basic",

        canHaveChildren: false,
        
        isVoid: false,

        defaultContent: "Text",

        defaultWidth: 150,

        defaultHeight: 30,

        display: "block",

        defaultClasses: ""

    },

    input: {

        type: "input",

        sizingBehavior: "intrinsic",

        tag: "input",

        name: "Input",

        icon: "⌨️",

        category: "forms",

        canHaveChildren: false,

        isVoid: true,

        defaultContent: "Placeholder",

        defaultWidth: 250,

        defaultHeight: 60,

        display: "inline-block",

        defaultClasses: ""

    },

    container: {

        type: "container",

        sizingBehavior: "fixed",

        tag: "div",

        name: "Container",

        icon: "📦",

        category: "layout",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",


        defaultHeight: 250,
        defaultWidth: 600,

        display: "block",

        defaultClasses: "border border-dashed"

    },

    image: {

        type: "image",

        sizingBehavior: "fixed",

        tag: "img",

        name: "Image",

        icon: "🖼️",

        category: "media",

        canHaveChildren: false,

        isVoid: true,

        defaultContent: "",

        defaultWidth: 300,

        defaultHeight: 200,

        display: "inline-block",

        defaultClasses: ""

    },

    section: {

        type: "section",

        sizingBehavior: "fixed",

        tag: "section",

        name: "Section",

        icon: "📄",

        category: "layout",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 600,

        defaultHeight: 250,

        display: "block",

        defaultClasses: ""

    },

    main: {

        type: "main",

        sizingBehavior: "fixed",

        tag: "main",

        name: "Main",

        icon: "🏠",

        category: "layout",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 600,

        defaultHeight: 250,

        display: "block",

        defaultClasses: ""

    },

    article: {

        type: "article",

        sizingBehavior: "fixed",

        tag: "article",

        name: "Article",

        icon: "📰",

        category: "layout",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 600,

        defaultHeight: 250,

        display: "block",

        defaultClasses: ""

    },

    header: {

        type: "header",

        sizingBehavior: "fixed",

        tag: "header",

        name: "Header",

        icon: "🔝",

        category: "layout",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 600,

        defaultHeight: 120,

        display: "block",

        defaultClasses: ""

    },

    footer: {

        type: "footer",

        sizingBehavior: "fixed",

        tag: "footer",

        name: "Footer",

        icon: "🔻",

        category: "layout",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 600,

        defaultHeight: 120,

        display: "block",

        defaultClasses: ""

    },

    nav: {

        type: "nav",

        sizingBehavior: "fixed",

        tag: "nav",

        name: "Nav",

        icon: "🧭",

        category: "layout",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 600,

        defaultHeight: 80,

        display: "block",

        defaultClasses: ""

    },
    
    h1: {
        type: "h1",

        sizingBehavior: "intrinsic",
        tag: "h1",
        name: "Heading 1",
        icon: "🔠",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Heading 1",
        defaultWidth: 300,
        defaultHeight: 50,
        display: "block",
        defaultClasses: ""
    },

    h2: {
        type: "h2",

        sizingBehavior: "intrinsic",
        tag: "h2",
        name: "Heading 2",
        icon: "🔡",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Heading 2",
        defaultWidth: 250,
        defaultHeight: 45,
        display: "block",
        defaultClasses: ""
    },

    h3: {
        type: "h3",

        sizingBehavior: "intrinsic",
        tag: "h3",
        name: "Heading 3",
        icon: "🔤",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Heading 3",
        defaultWidth: 200,
        defaultHeight: 40,
        display: "block",
        defaultClasses: ""
    },

    h4: {
        type: "h4",

        sizingBehavior: "intrinsic",
        tag: "h4",
        name: "Heading 4",
        icon: "🔤",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Heading 4",
        defaultWidth: 180,
        defaultHeight: 35,
        display: "block",
        defaultClasses: ""
    },

    h5: {
        type: "h5",

        sizingBehavior: "intrinsic",
        tag: "h5",
        name: "Heading 5",
        icon: "🔤",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Heading 5",
        defaultWidth: 160,
        defaultHeight: 30,
        display: "block",
        defaultClasses: ""
    },

    h6: {
        type: "h6",

        sizingBehavior: "intrinsic",
        tag: "h6",
        name: "Heading 6",
        icon: "🔤",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Heading 6",
        defaultWidth: 140,
        defaultHeight: 25,
        display: "block",
        defaultClasses: ""
    },

    span: {
        type: "span",

        sizingBehavior: "intrinsic",
        tag: "span",
        name: "Span",
        icon: "🏷️",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Span",
        defaultWidth: 150,
        defaultHeight: 30,
        display: "inline",
        defaultClasses: ""
    },

    textarea: {
        type: "textarea",

        sizingBehavior: "intrinsic",
        tag: "textarea",
        name: "Textarea",
        icon: "📄",
        category: "forms",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Textarea",
        defaultWidth: 300,
        defaultHeight: 100,
        display: "inline-block",
        defaultClasses: ""
    },

    label: {
        type: "label",

        sizingBehavior: "intrinsic",
        tag: "label",
        name: "Label",
        icon: "🏷️",
        category: "forms",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Label",
        defaultWidth: 120,
        defaultHeight: 30,
        display: "inline-block",
        defaultClasses: ""
    },

    strong: {
        type: "strong",

        sizingBehavior: "intrinsic",
        tag: "strong",
        name: "Strong",
        icon: "💪",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Strong Text",
        defaultWidth: 150,
        defaultHeight: 30,
        display: "inline",
        defaultClasses: ""
    },

    em: {
        type: "em",

        sizingBehavior: "intrinsic",
        tag: "em",
        name: "Emphasis",
        icon: "✏️",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Emphasized Text",
        defaultWidth: 150,
        defaultHeight: 30,
        display: "inline",
        defaultClasses: ""
    },

    blockquote: {
        type: "blockquote",

        sizingBehavior: "intrinsic",
        tag: "blockquote",
        name: "Blockquote",
        icon: "❝",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Quote",
        defaultWidth: 300,
        defaultHeight: 80,
        display: "block",
        defaultClasses: ""
    },

    code: {
        type: "code",

        sizingBehavior: "intrinsic",
        tag: "code",
        name: "Code",
        icon: "💻",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "console.log('hello')",
        defaultWidth: 250,
        defaultHeight: 30,
        display: "inline",
        defaultClasses: ""
    },

    pre: {
        type: "pre",

        sizingBehavior: "intrinsic",
        tag: "pre",
        name: "Preformatted",
        icon: "📜",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Preformatted Text",
        defaultWidth: 350,
        defaultHeight: 120,
        display: "block",
        defaultClasses: ""
    },

    ul: {

        type: "ul",

        sizingBehavior: "fixed",

        tag: "ul",

        name: "Unordered List",

        icon: "📋",

        category: "lists",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 300,

        defaultHeight: 120,

        display: "block",

        defaultClasses: ""

    },

    ol: {

        type: "ol",

        sizingBehavior: "fixed",

        tag: "ol",

        name: "Ordered List",

        icon: "🔢",

        category: "lists",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 300,

        defaultHeight: 120,

        display: "block",

        defaultClasses: ""

    },

    li: {

        type: "li",

        sizingBehavior: "fixed",

        tag: "li",

        name: "List Item",

        icon: "•",

        category: "lists",

        canHaveChildren: true,

        isVoid: false,
        
        fillWidth: true,

        defaultContent: "",

        defaultWidth: 200,

        defaultHeight: 40,

        display: "list-item",

        defaultClasses: ""

    },

    a: {
        type: "a",
        sizingBehavior: "fixed",
        tag: "a",
        name: "Link",
        icon: "🔗",
        category: "typography",
        canHaveChildren: true,
        isVoid: false,
        defaultContent: "",
        defaultWidth: 100,
        defaultHeight: 30,
        display: "inline-block",
        defaultClasses: "text-blue-500 hover:underline"
    },


    aside: {

        type: "aside",

        sizingBehavior: "fixed",

        tag: "aside",

        name: "Aside",

        icon: "📌",

        category: "layout",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 300,

        defaultHeight: 200,

        display: "block",

        defaultClasses: ""

    },

    figure: {

        type: "figure",

        sizingBehavior: "fixed",

        tag: "figure",

        name: "Figure",

        icon: "🖼️",

        category: "media",

        canHaveChildren: true,

        isVoid: false,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 300,

        defaultHeight: 250,

        display: "block",

        defaultClasses: ""

    },

    figcaption: {

        type: "figcaption",

        sizingBehavior: "intrinsic",

        tag: "figcaption",

        name: "Figcaption",

        icon: "🏷️",

        category: "media",

        canHaveChildren: false,

        isVoid: false,

        defaultContent: "Caption",

        defaultWidth: 200,

        defaultHeight: 30,

        display: "block",

        defaultClasses: ""

    },

    address: {

        type: "address",

        sizingBehavior: "fixed",

        tag: "address",

        name: "Address",

        icon: "📍",

        category: "semantic",

        canHaveChildren: false,

        isVoid: false,

        defaultContent: "Address",

        defaultWidth: 250,

        defaultHeight: 50,

        display: "block",

        defaultClasses: ""

    },

    video: {

        type: "video",

        sizingBehavior: "fixed",

        tag: "video",

        name: "Video",

        icon: "🎥",

        category: "media",

        canHaveChildren: false,

        isVoid: false,

        defaultContent: "",

        defaultWidth: 400,

        defaultHeight: 250,

        display: "block",

        defaultClasses: ""

    },

    audio: {

        type: "audio",

        sizingBehavior: "fixed",

        tag: "audio",

        name: "Audio",

        icon: "🎵",

        category: "media",

        canHaveChildren: false,

        isVoid: false,

        defaultContent: "",

        defaultWidth: 300,

        defaultHeight: 50,

        display: "block",

        defaultClasses: ""

    },

    iframe: {

        type: "iframe",

        sizingBehavior: "fixed",

        tag: "iframe",

        name: "Iframe",

        icon: "🌐",

        category: "media",

        canHaveChildren: false,

        isVoid: false,

        defaultContent: "",

        defaultWidth: 500,

        defaultHeight: 300,

        display: "block",

        defaultClasses: ""

    },

    hr: {

        type: "hr",

        sizingBehavior: "fixed",

        tag: "hr",

        name: "Horizontal Rule",

        icon: "➖",

        category: "basic",

        canHaveChildren: false,

        isVoid: true,

        fillWidth: true,

        defaultContent: "",

        defaultWidth: 400,

        defaultHeight: 2,

        display: "block",

        defaultClasses: ""

    },

    br: {

        type: "br",

        sizingBehavior: "fixed",

        tag: "br",

        name: "Line Break",

        icon: "↵",

        category: "basic",

        canHaveChildren: false,

        isVoid: true,

        defaultContent: "",

        defaultWidth: 0,

        defaultHeight: 0,

        display: "inline",

        defaultClasses: ""

    },

    small: {

        type: "small",

        sizingBehavior: "fixed",

        tag: "small",

        name: "Small Text",

        icon: "🔍",

        category: "typography",

        canHaveChildren: false,

        isVoid: false,

        defaultContent: "Small Text",

        defaultWidth: 120,

        defaultHeight: 20,

        display: "inline",

        defaultClasses: ""

    },

    mark: {

        type: "mark",

        sizingBehavior: "fixed",

        tag: "mark",

        name: "Highlight",

        icon: "🖍️",

        category: "typography",

        canHaveChildren: false,

        isVoid: false,

        defaultContent: "Highlighted Text",

        defaultWidth: 180,

        defaultHeight: 30,

        display: "inline",

        defaultClasses: ""

    },

    link: {
        type: "link",

        sizingBehavior: "fixed",
        tag: "a",
        name: "Link",
        icon: "🔗",
        category: "typography",
        canHaveChildren: false,
        isVoid: false,
        defaultContent: "Click Here",
        defaultWidth: 100,
        defaultHeight: 30,
        display: "inline-block",
    },
    form: {
        type: "form",

        sizingBehavior: "fixed", tag: "form", name: "Form", icon: "📝", category: "forms",
        canHaveChildren: true, isVoid: false, fillWidth: true, defaultWidth: 400, defaultHeight: 300, display: "block", defaultClasses: ""
    },
    select: {
        type: "select",

        sizingBehavior: "fixed", tag: "select", name: "Select Dropdown", icon: "🔽", category: "forms",
        canHaveChildren: true, isVoid: false, defaultWidth: 150, defaultHeight: 40, display: "inline-block", defaultClasses: "border border-gray-300 rounded p-1"
    },
    option: {
        type: "option",

        sizingBehavior: "fixed", tag: "option", name: "Option", icon: "🔹", category: "forms",
        canHaveChildren: false, isVoid: false, defaultContent: "Option", defaultWidth: 100, defaultHeight: 20, display: "block", defaultClasses: ""
    },
    fieldset: {
        type: "fieldset",

        sizingBehavior: "fixed", tag: "fieldset", name: "Fieldset", icon: "🔲", category: "forms",
        canHaveChildren: true, isVoid: false, fillWidth: true, defaultWidth: 300, defaultHeight: 150, display: "block", defaultClasses: "border border-gray-300 p-2"
    },
    legend: {
        type: "legend",

        sizingBehavior: "fixed", tag: "legend", name: "Legend", icon: "🏷️", category: "forms",
        canHaveChildren: false, isVoid: false, defaultContent: "Legend", defaultWidth: 100, defaultHeight: 25, display: "block", defaultClasses: "font-semibold"
    },
    table: {
        type: "table",

        sizingBehavior: "fixed", tag: "table", name: "Table", icon: "📊", category: "tables",
        canHaveChildren: true, isVoid: false, fillWidth: true, defaultWidth: 400, defaultHeight: 200, display: "table", defaultClasses: "border-collapse border border-gray-200 bg-white"
    },
    thead: {
        type: "thead",

        sizingBehavior: "fixed", tag: "thead", name: "Table Head", icon: "🔝", category: "tables",
        canHaveChildren: true, isVoid: false, fillWidth: true, defaultWidth: 400, defaultHeight: 40, display: "table-header-group", defaultClasses: "bg-gray-50"
    },
    tbody: {
        type: "tbody",

        sizingBehavior: "fixed", tag: "tbody", name: "Table Body", icon: "📋", category: "tables",
        canHaveChildren: true, isVoid: false, fillWidth: true, defaultWidth: 400, defaultHeight: 120, display: "table-row-group", defaultClasses: ""
    },
    tr: {
        type: "tr",

        sizingBehavior: "fixed", tag: "tr", name: "Table Row", icon: "➖", category: "tables",
        canHaveChildren: true, isVoid: false, fillWidth: true, defaultWidth: 400, defaultHeight: 40, display: "table-row", defaultClasses: "border-b border-gray-100"
    },
    th: {
        type: "th",

        sizingBehavior: "fixed", tag: "th", name: "Table Header Cell", icon: "🔠", category: "tables",
        canHaveChildren: false, isVoid: false, defaultContent: "Header", defaultWidth: 100, defaultHeight: 40, display: "table-cell", defaultClasses: "p-2 font-bold text-left border border-gray-200"
    },
    td: {
        type: "td",

        sizingBehavior: "fixed", tag: "td", name: "Table Data Cell", icon: "🔡", category: "tables",
        canHaveChildren: false, isVoid: false, defaultContent: "Data", defaultWidth: 100, defaultHeight: 40, display: "table-cell", defaultClasses: "p-2 border border-gray-200"
    },
    details: {
        type: "details",

        sizingBehavior: "fixed", tag: "details", name: "Details", icon: "▶️", category: "interactive",
        canHaveChildren: true, isVoid: false, fillWidth: true, defaultWidth: 300, defaultHeight: 50, display: "block", defaultClasses: "border border-gray-200 rounded p-2"
    },
    summary: {
        type: "summary",

        sizingBehavior: "fixed", tag: "summary", name: "Summary", icon: "📑", category: "interactive",
        canHaveChildren: false, isVoid: false, defaultContent: "Click to expand", defaultWidth: 200, defaultHeight: 30, display: "list-item", defaultClasses: "cursor-pointer font-medium"
    },
    dialog: {
        type: "dialog",

        sizingBehavior: "fixed", tag: "dialog", name: "Dialog", icon: "💬", category: "interactive",
        canHaveChildren: true, isVoid: false, defaultWidth: 400, defaultHeight: 300, display: "block", defaultClasses: "border border-gray-300 shadow-xl rounded-xl p-4 bg-white"
    },
    progress: {
        type: "progress",

        sizingBehavior: "fixed", tag: "progress", name: "Progress Bar", icon: "⏳", category: "interactive",
        canHaveChildren: false, isVoid: false, defaultWidth: 200, defaultHeight: 20, display: "inline-block", defaultClasses: ""
    },
    meter: {
        type: "meter",

        sizingBehavior: "fixed", tag: "meter", name: "Meter", icon: "🌡️", category: "interactive",
        canHaveChildren: false, isVoid: false, defaultWidth: 150, defaultHeight: 20, display: "inline-block", defaultClasses: ""
    },
    sub: {
        type: "sub",

        sizingBehavior: "fixed", tag: "sub", name: "Subscript", icon: "👇", category: "typography",
        canHaveChildren: false, isVoid: false, defaultContent: "sub", defaultWidth: 40, defaultHeight: 20, display: "inline", defaultClasses: "text-xs align-sub"
    },
    sup: {
        type: "sup",

        sizingBehavior: "fixed", tag: "sup", name: "Superscript", icon: "👆", category: "typography",
        canHaveChildren: false, isVoid: false, defaultContent: "sup", defaultWidth: 40, defaultHeight: 20, display: "inline", defaultClasses: "text-xs align-super"
    },
    del: {
        type: "del",

        sizingBehavior: "fixed", tag: "del", name: "Deleted Text", icon: "❌", category: "typography",
        canHaveChildren: false, isVoid: false, defaultContent: "deleted", defaultWidth: 80, defaultHeight: 20, display: "inline", defaultClasses: "line-through text-red-500"
    },
    ins: {
        type: "ins",

        sizingBehavior: "fixed", tag: "ins", name: "Inserted Text", icon: "✅", category: "typography",
        canHaveChildren: false, isVoid: false, defaultContent: "inserted", defaultWidth: 80, defaultHeight: 20, display: "inline", defaultClasses: "underline text-green-500"
    },
    kbd: {
        type: "kbd",

        sizingBehavior: "fixed", tag: "kbd", name: "Keyboard Key", icon: "⌨️", category: "typography",
        canHaveChildren: false, isVoid: false, defaultContent: "Ctrl", defaultWidth: 50, defaultHeight: 25, display: "inline-block", defaultClasses: "bg-gray-100 border border-gray-300 rounded px-1.5 py-0.5 text-sm font-mono shadow-sm"
    },
    time: {
        type: "time",

        sizingBehavior: "fixed", tag: "time", name: "Time", icon: "🕒", category: "typography",
        canHaveChildren: false, isVoid: false, defaultContent: "12:00 PM", defaultWidth: 80, defaultHeight: 20, display: "inline", defaultClasses: ""
    }
};