import type { HtmxAttributes } from "./htmx-attributes";
import type { HtmxEvents } from "./htmx-events";

declare global {
  const htmx: {
    /**
     * Adds a class to the given element
     *
     * @param elt - the element to add the class to
     * @param class - the class to add
     * @param delay - delay (in milliseconds ) before class is added
     * @see https://htmx.org/api/#addClass
     */
    addClass(elt: HTMLElement, className: string, delay?: number): void;

    /**
     * Issues an htmx-style AJAX request
     *
     * @param verb - 'GET', 'POST', etc.
     * @param path - the URL path to make the request
     * @param element - the element to target (defaults to the body when omitted)
     * @param selector - a CSS selector for the target (alternative to element)
     * @param context - a context object
     * @see https://htmx.org/api/#ajax
     */
    ajax(verb: HttpVerb, path: string): Promise<void>;
    ajax(verb: HttpVerb, path: string, element: HTMLElement): Promise<void>;
    ajax(verb: HttpVerb, path: string, selector: string): Promise<void>;
    ajax(
      verb: HttpVerb,
      path: string,
      context: {
        /** the source element of the request, `hx-*` attrs which affect the request will be resolved against that element and its ancestors */
        source: HTMLElement;
        /** an event that "triggered" the request */
        event: Event;
        /** a callback that will handle the response HTML */
        handler?: (content: string) => void;
        /** the target to swap the response into */
        target?: HTMLElement;
        /** how the response will be swapped in relative to the target */
        swap?: string;
        /** values to submit with the request */
        values?: Record<string, string | number | boolean>;
        /** headers to submit with the request */
        headers?: Record<string, string>;
        /** allows you to select the content you want swapped from a response */
        select?: string;
        /** allows you to select content for out-of-band swaps from a response */
        selectOOB?: string | string[];
        /** can be `'true'` or a path to push a URL into browser location history */
        push?: true | string;
        /** can be `'true'` or a path to replace the URL in the browser location history */
        replace?: true | string;
      },
    ): Promise<void>;

    /**
     * Finds the closest parent to the given element matching the selector
     *
     * @param elt - the element to find the selector from
     * @param selector - the selector to find
     * @see https://htmx.org/api/#closest
     */
    closest(elt: HTMLElement, selector: string): void;

    /**
     * A property that holds the current htmx config object
     * @see https://htmx.org/api/#config
     */
    config: HtmxConfig;

    /**
     * A property holding the function to create SSE EventSource objects for htmx
     * @see https://htmx.org/api/#createEventSource
     */
    createEventSource: (url: string) => EventSource;

    /**
     * A property holding the function to create WebSocket objects for htmx
     * @see https://htmx.org/api/#createWebSocket
     */
    createWebSocket: (url: string) => WebSocket;

    /**
     * Defines an htmx extension
     *
     * @param name - the extension name
     * @param ext - the extension definition
     * @see https://htmx.org/api/#defineExtension
     */
    defineExtension(name: string, ext: Record<string, Function>): void;

    /**
     * Finds a single element matching the selector
     *
     * @param elt - the root element to find the matching element in, inclusive
     * @param selector - the selector to match
     * @see https://htmx.org/api/#find
     */
    find(selector: string): HTMLElement;
    find(elt: HTMLElement, selector: string): HTMLElement;

    /**
     * Finds all elements matching a given selector
     *
     * @param elt - the root element to find the matching elements in, inclusive
     * @param selector - the selector to match
     * @see https://htmx.org/api/#find
     */
    findAll(selector: string): HTMLElement[];
    findAll(elt: HTMLElement, selector: string): HTMLElement[];

    /**
     * Installs a logger that will log all htmx events
     * @see https://htmx.org/api/#logAll
     */
    logAll(): void;

    /**
     * Log no htmx events, call this to turn off the debugger if you previously enabled it
     * @see https://htmx.org/api/#logNone
     */
    logNone(): void;

    /**
     * A property set to the current logger (default is `null`)
     * @see https://htmx.org/api/#logger
     */
    logger: null | ((elt: HTMLElement, eventName: string, detail: any) => void);

    /**
     * Removes an event listener from the given element
     *
     * @param target - the element to remove the listener from
     * @param eventName - the event name to remove the listener from
     * @param listener - the listener to remove
     * @see https://htmx.org/api/#off
     */
    off(eventName: string, listener: Function): void;
    off(target: string, eventName: string, listener: Function): void;

    /**
     * Creates an event listener on the given element, returning it
     *
     * @param target - the element to add the listener to
     * @param eventName - the event name to add the listener for
     * @param listener - the listener to add
     * @param options - an `options` object (or a `useCapture` boolean) to add to the event listener (optional)
     * @see https://htmx.org/api/#on
     */
    on(
      eventName: string,
      listener: Function,
      options?: Parameters<typeof addEventListener>[2],
    ): void;
    on(
      target: string,
      eventName: string,
      listener: Function,
      options?: Parameters<typeof addEventListener>[2],
    ): void;

    /**
     * Adds a callback handler for the `htmx:load` event
     *
     * @param callback - the callback to call on newly loaded content
     * @see https://htmx.org/api/#onLoad
     */
    onLoad(callback: (elt: HTMLElement) => void): void;

    /**
     * Parses an interval declaration into a millisecond value
     *
     * @param str - timing string
     * @see https://htmx.org/api/#parseInterval
     */
    parseInterval(str: `${number}${"m" | "s" | "ms"}`): number;

    /**
     * Processes the given element and its children, hooking up any htmx behavior
     *
     * @param elt - element to process
     * @see https://htmx.org/api/#process
     */
    process(elt: HTMLElement): void;

    /**
     * Removes the given element
     *
     * @param elt - element to remove
     * @param delay - delay (in milliseconds ) before element is removed
     * @see https://htmx.org/api/#remove
     */
    remove(elt: HTMLElement, delay?: number): void;

    /**
     * Removes a class from the given element
     *
     * @param elt - element to remove the class from
     * @param class - the class to remove
     * @param delay - delay (in milliseconds) before class is removed
     * @see https://htmx.org/api/#removeClass
     */
    removeClass(elt: HTMLElement, className: string, delay?: number): void;

    /**
     * Removes an htmx extension
     *
     * @param name - the name of the extension to remove
     * @see https://htmx.org/api/#removeExtension
     */
    removeExtension(name: string): void;

    /**
     * Performs swapping (and settling) of HTML content
     *
     * @param target - the HTML element or string selector of swap target
     * @param content - string representation of content to be swapped
     * @param swapSpec - swapping specification, representing parameters from `hx-swap`
     * @param swapOptions - additional _optional_ parameters for swapping
     * @see https://htmx.org/api/#swap
     */
    swap(
      target: HTMLElement,
      content: string,
      swapSpec: HtmxSwapSpec,
      swapOptions?: HtmxSwapOptions,
    ): void;

    /**
     * Takes a class from other elements for the given element
     *
     * @param elt - the element that will take the class
     * @param class - the class to take
     * @see https://htmx.org/api/#takeClass
     */
    takeClass(elt: HTMLElement, className: string): void;

    /**
     * Toggles a class from the given element
     *
     * @param elt - the element to toggle the class on
     * @param class - the class to toggle
     * @see https://htmx.org/api/#toggleClass
     */
    toggleClass(elt: HTMLElement, className: string): void;

    /**
     * Triggers an event on an element
     *
     * @param elt - the element to trigger the event on
     * @param name - the name of the event to trigger
     * @param detail - details for the event
     * @see https://htmx.org/api/#trigger
     */
    trigger(elt: HTMLElement, name: string, detail: object): void;

    /**
     * Returns the input values associated with the given element
     *
     * @param elt - the element to resolve values on
     * @param requestType - the request type (e.g. get or post) non-GET’s will include the enclosing form of the element. Defaults to post
     * @see https://htmx.org/api/#values
     */
    values(elt: HTMLElement, requestType: HttpVerb): void;
  };
}

interface HtmxConfig {
  /**
   * defaults to `true`, really only useful for testing
   */
  historyEnabled: boolean;

  /**
   * defaults to 10
   */
  historyCacheSize: number;

  /**
   * defaults to `false`, if set to `true` htmx will issue a full page refresh on history misses rather than use an AJAX request
   */
  refreshOnHistoryMiss: boolean;

  /**
   * defaults to `innerHTML`
   */
  defaultSwapStyle: string;

  /**
   * defaults to 0
   */
  defaultSwapDelay: number;

  /**
   * defaults to 20
   */
  defaultSettleDelay: number;

  /**
   * defaults to `true` (determines if the indicator styles are loaded)
   */
  includeIndicatorStyles: boolean;

  /**
   * defaults to `htmx-indicator`
   */
  indicatorClass: string;

  /**
   * defaults to `htmx-request`
   */
  requestClass: string;

  /**
   * defaults to `htmx-added`
   */
  addedClass: string;

  /**
   * defaults to `htmx-settling`
   */
  settlingClass: string;

  /**
   * defaults to `htmx-swapping`
   */
  swappingClass: string;

  /**
   * defaults to `true`, can be used to disable htmx’s use of eval for certain features (e.g. trigger filters)
   */
  allowEval: boolean;

  /**
   * defaults to `true`, determines if htmx will process script tags found in new content
   */
  allowScriptTags: boolean;

  /**
   * defaults to `''`, meaning that no nonce will be added to inline scripts
   */
  inlineScriptNonce: string;

  /**
   * defaults to `''`, meaning that no nonce will be added to inline styles
   */
  inlineStyleNonce: string;

  /**
   * defaults to `["class", "style", "width", "height"]`, the attributes to settle during the settling phase
   */
  attributesToSettle: string[];

  /**
   * defaults to `full-jitter`
   */
  wsReconnectDelay: string | Function;

  /**
   * defaults to `blob`, the the type of binary data being received over the WebSocket connection
   */
  wsBinaryType: string;

  /**
   * defaults to `[hx-disable], [data-hx-disable]`, htmx will not process elements with this attribute on it or a parent
   */
  disableSelector: string[];

  /**
   * defaults to `false`. If it is set to `true`, the inheritance of attributes is completely disabled and you can explicitly specify the inheritance with the hx-inherit attribute.
   */
  disableInheritance: boolean;

  /**
   * defaults to `false`, allow cross-site Access-Control requests using credentials such as cookies, authorization headers or TLS client certificates
   */
  withCredentials: boolean;

  /**
   * defaults to 0, the number of milliseconds a request can take before automatically being terminated
   */
  timeout: number;

  /**
   * defaults to ‘instant’, the scroll behavior when using the show modifier with `hx-swap`. The allowed values are `instant` (scrolling should happen instantly in a single jump), `smooth` (scrolling should animate smoothly) and `auto` (scroll behavior is determined by the computed value of scroll-behavior).
   */
  scrollBehavior: "instant" | "smooth" | "auto";

  /**
   * if the focused element should be scrolled into view, defaults to false and can be overridden using the focus-scroll swap modifier.
   */
  defaultFocusScroll: boolean;

  /**
   * defaults to false, if set to true htmx will append the target element to the `GET` request in the format `org.htmx.cache-buster=targetElementId`
   */
  getCacheBusterParam: boolean;

  /**
   * if set to `true`, htmx will use the View Transition API when swapping in new content.
   */
  globalViewTransitions: boolean;

  /**
   * defaults to `["get", "delete"]`, htmx will format requests with these methods by encoding their parameters in the URL, not the request body
   */
  methodsThatUseUrlParams: HttpVerb[];

  /**
   * defaults to `true`, whether to only allow AJAX requests to the same domain as the current document
   */
  selfRequestsOnly: boolean;

  /**
   * defaults to `false`, if set to `true` htmx will not update the title of the document when a `title` tag is found in new content
   */
  ignoreTitle: boolean;

  /**
   * defaults to `true`, whether or not the target of a boosted element is scrolled into the viewport. If `hx-target` is omitted on a boosted element, the target defaults to `body`, causing the page to scroll to the top.
   */
  scrollIntoViewOnBoost: boolean;

  /**
   * defaults to `null`, the cache to store evaluated trigger specifications into, improving parsing performance at the cost of more memory usage. You may define a simple object to use a never-clearing cache, or implement your own system using a proxy object
   */
  triggerSpecsCache: null | object;

  /**
   * the default Response Handling behavior for response status codes can be configured here to either swap or error
   */
  responseHandling: HtmxResponseHandlingConfig[];

  /**
   * defaults to `true`, whether to process OOB swaps on elements that are nested within the main response element. See Nested OOB Swaps.
   */
  allowNestedOobSwaps: boolean;

  /**
   * defaults to `true`, Whether to treat history cache miss full page reload requests as a “HX-Request” by returning this response header. This should always be disabled when using HX-Request header to optionally return partial responses
   */
  historyRestoreAsHxRequest: boolean;

  /**
   * defaults to `false`, Whether to report input validation errors to the end user and update focus to the first input that fails validation. This should always be enabled as this matches default browser form submit behaviour
   */
  reportValidityOfForms: boolean;
}

interface HtmxResponseHandlingConfig {
  /** a `string` representing a regular expression that will be tested against response codes. */
  code: string;

  /** `true` if the response should be swapped into the DOM, `false` otherwise */
  swap: boolean;

  /** `true` if htmx should treat this response as an error */
  error?: boolean;

  /** `true` if htmx should ignore title tags in the response */
  ignoreTitle?: boolean;

  /** A CSS selector to use to select content from the response */
  select?: string;

  /** A CSS selector specifying an alternative target for the response */
  target?: string;

  /** An alternative swap mechanism for the response */
  swapOverride?: string;
}

interface HtmxSwapSpec {
  /** swapping style (innerHTML, outerHTML, beforebegin etc) */
  swapStyle: HtmxAttributes["hx-swap"];

  /** delays before swapping */
  swapDelay?: number;

  /** delays before settling */
  settleDelay?: number;

  /** whether to use HTML transitions for swap */
  transition?: boolean;

  /** disables page title updates */
  ignoreTitle?: boolean;

  /** specifies head tag handling strategy (merge or append). Leave empty to disable head handling */
  head?: "merge" | "append";

  /** specifies scroll handling after swap */
  scroll?: string;
  /** specifies scroll handling after swap */
  scrollTarget?: string;
  /** specifies scroll handling after swap */
  show?: string;
  /** specifies scroll handling after swap */
  showTarget?: string;
  /** specifies scroll handling after swap */
  focusScroll?: string;
}

interface HtmxSwapOptions {
  /** selector for the content to be swapped (equivalent of `hx-select`) */
  select?: string;

  /** selector for the content to be swapped out-of-band (equivalent of `hx-select-oob`) */
  selectOOB?: string;

  /** an object to be attached to `htmx:afterSwap` and `htmx:afterSettle` elements */
  eventInfo?: object;

  /** an anchor element that triggered scroll, will be scrolled into view on settle. Provides simple alternative to full scroll handling */
  anchor?: HTMLAnchorElement;

  /** DOM element that serves as context to swapping operation. Currently used to find extensions enabled for specific element */
  contextElement?: HTMLElement;

  /** callback function called after swap */
  afterSwapCallback?: () => void;

  /** callback function called after settle */
  afterSettleCallback?: () => void;
}

type HttpVerb =
  | "GET"
  | "HEAD"
  | "POST"
  | "PUT"
  | "DELETE"
  | "CONNECT"
  | "OPTIONS"
  | "TRACE"
  | "PATCH"
  | "get"
  | "head"
  | "post"
  | "put"
  | "delete"
  | "connect"
  | "options"
  | "trace"
  | "patch";

export { HtmxAttributes, HtmxEvents };
