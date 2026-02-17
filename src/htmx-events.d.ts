/**
 * Configuration object for an htmx AJAX request
 * @see https://htmx.org/events/
 */
export interface HtmxRequestConfig {
  /** The element that dispatched the request */
  elt: HTMLElement;
  /** The path/URL of the request */
  path: string;
  /** The HTTP verb (e.g. get, post, put, patch, delete) */
  verb: string;
  /** The target element for the swap */
  target: HTMLElement;
  /** Whether parameters are sent in the URL (e.g. for GET) */
  useUrlParams: boolean;
  /** Parameters that will be submitted with the request */
  parameters: Record<string, string | string[]>;
  /** Parameters before filtering by `hx-params` */
  unfilteredParameters: Record<string, string | string[]>;
  /** Request headers (HX-* and Content-Type; some values may be null) */
  headers: Record<string, string | null>;
  /** Validation errors (if any) */
  errors: unknown[];
  /** Whether to send credentials with cross-origin requests */
  withCredentials: boolean;
  /** Request timeout in ms (0 = no timeout) */
  timeout: number;
  /** The event that triggered the request (e.g. click) */
  triggeringEvent: Event;
}

export interface HtmxEvents {
  /**
   * triggered after an AJAX request has completed processing a successful response
   * @see https://htmx.org/events/#htmx:afterOnLoad
   */
  ["htmx:afterOnLoad"]?: (
    evt: CustomEvent<{
      /**
       * the element that dispatched the request or if the body no longer contains the element then the closest parent
       */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered after htmx has initialized a node
   * @see https://htmx.org/events/#htmx:afterProcessNode
   */
  ["htmx:afterProcessNode"]?: (
    evt: CustomEvent<{
      /** the element being initialized */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered after an AJAX request has completed
   * @see https://htmx.org/events/#htmx:afterRequest
   */
  ["htmx:afterRequest"]?: (
    evt: CustomEvent<{
      /** the element that dispatched the request or if the body no longer contains the element then the closest parent */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
      /** `true` if the response has a 20x status code or is marked `detail.isError = false` in the `htmx:beforeSwap` event, else `false` */
      successful: boolean;
      /** `true` if the response does not have a 20x status code or is marked `detail.isError = true` in the `htmx:beforeSwap` event, else `false` */
      failed: boolean;
    }>,
  ) => void;

  /**
   * triggered after the DOM has settled
   * @see https://htmx.org/events/#htmx:afterSettle
   */
  ["htmx:afterSettle"]?: (
    evt: CustomEvent<{
      /** the updated element */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered after new content has been swapped in
   * @see https://htmx.org/events/#htmx:afterSwap
   */
  ["htmx:afterSwap"]?: (
    evt: CustomEvent<{
      /** the swapped in element */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered before htmx disables an element or removes it from the DOM
   * @see https://htmx.org/events/#htmx:beforeCleanupElement
   */
  ["htmx:beforeCleanupElement"]?: (
    evt: CustomEvent<{
      /** the element to be cleaned up */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered before any response processing occurs
   * @see https://htmx.org/events/#htmx:beforeOnLoad
   */
  ["htmx:beforeOnLoad"]?: (
    evt: CustomEvent<{
      /** the element that dispatched the request */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered before htmx initializes a node
   * @see https://htmx.org/events/#htmx:beforeProcessNode
   */
  ["htmx:beforeProcessNode"]?: (
    evt: CustomEvent<{
      /** the element being initialized */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered before an AJAX request is made
   * @see https://htmx.org/events/#htmx:beforeRequest
   */
  ["htmx:beforeRequest"]?: (
    evt: CustomEvent<{
      /** the element that dispatched the request */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the target of the request */
      target: HTMLElement;
      /** `true` if the request is via an element using boosting */
      boosted: boolean;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered before a swap is done, allows you to configure the swap
   * @see https://htmx.org/events/#htmx:beforeSwap
   */
  ["htmx:beforeSwap"]?: (
    evt: CustomEvent<{
      /** the target of the swap */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** `true` if the request is via an element using boosting */
      boosted: boolean;
      /** the configuration of the AJAX request. `requestConfig.elt` - the element that dispatched the request */
      requestConfig: HtmxRequestConfig;
      /** if the content will be swapped (defaults to `false` for non-200 response codes) */
      shouldSwap: boolean;
      /** if `true` any title tag in the response will be ignored */
      ignoreTitle: boolean;
      /** whether error events should be triggered and also determines the values of `detail.successful` and `detail.failed` in later events */
      isError: boolean;
      /** the server response as text to be used for the swap */
      serverResponse: string;
      /** add this to use instead of an `hx-select` value */
      selectOverride?: string;
      /** add this to use instead of an `hx-swap` value */
      swapOverride?: string;
      /** the target of the swap */
      target: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered just before an ajax request is sent
   * @see https://htmx.org/events/#htmx:beforeSend
   */
  ["htmx:beforeSend"]?: (
    evt: CustomEvent<{
      /** the element that dispatched the request */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered before the View Transition wrapped swap occurs
   * @see https://htmx.org/events/#htmx:beforeTransition
   */
  ["htmx:beforeTransition"]?: (
    evt: CustomEvent<{
      /** the element that dispatched the request */
      elt: HTMLElement;
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** `true` if the request is via an element using boosting */
      boosted: boolean;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
      /** if the content will be swapped (defaults to `false` for non-200 response codes) */
      shouldSwap: boolean;
      /** the target of the swap */
      target: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered before the request, allows you to customize parameters, headers
   * @see https://htmx.org/events/#htmx:configRequest
   */
  ["htmx:configRequest"]?: (
    evt: CustomEvent<{
      /** the parameters that will be submitted in the request */
      parameters: Record<string, string | string[]>;
      /** the parameters that were found before filtering by `hx-params` */
      unfilteredParameters: Record<string, string | string[]>;
      /** the request headers */
      headers: Record<string, string>;
      /** the element that triggered the request */
      elt: HTMLElement;
      /** the target of the request */
      target: HTMLElement;
      /** the HTTP verb in use */
      verb: string;
    }>,
  ) => void;

  /**
   * triggered after a trigger occurs on an element, allows you to cancel (or delay) issuing the AJAX request
   * @see https://htmx.org/events/#htmx:confirm
   */
  ["htmx:confirm"]?: (
    evt: CustomEvent<{
      /** the element in question */
      elt: HTMLElement;
      /** additional request information (mostly unused) */
      etc: unknown;
      /** a function that can be invoked to issue the request (should be paired with `evt.preventDefault()`!), if skipConfirmation is `true` the original `window.confirm()` is not executed */
      issueRequest: (skipConfirmation?: boolean) => void;
      /** the path of the request */
      path: string;
      /** the element that triggered the request */
      target: HTMLElement;
      /** the original event that triggered this request */
      triggeringEvent: Event;
      /** the verb of the request (e.g. `GET`) */
      verb: string;
      /** the question passed to `hx-confirm` attribute (only available if `hx-confirm` attribute is present) */
      question?: string;
    }>,
  ) => void;

  /**
   * triggered on an error during cache writing
   * @see https://htmx.org/events/#htmx:historyCacheError
   */
  ["htmx:historyCacheError"]?: (
    evt: CustomEvent<{
      /** the `Exception` that was thrown when attempting to save history to `localStorage` */
      cause: unknown;
    }>,
  ) => void;

  /**
   * triggered on a cache hit in the history subsystem
   * @see https://htmx.org/events/#htmx:historyCacheHit
   */
  ["htmx:historyCacheHit"]?: (
    evt: CustomEvent<{
      /** the history element or body that will get replaced */
      historyElt: HTMLElement;
      /** `item.content` - the content of the cache that will be swapped in. `item.title` - the page title to update from the cache */
      item: { content: string; title: string };
      /** the path and query of the page being restored */
      path: string;
      /** the `swapSpec` to be used containing the defatul `swapStyle`='innerHTML' */
      swapSpec: { swapStyle?: string; [key: string]: unknown };
    }>,
  ) => void;

  /**
   * triggered on a cache miss in the history subsystem
   * @see https://htmx.org/events/#htmx:historyCacheMiss
   */
  ["htmx:historyCacheMiss"]?: (
    evt: CustomEvent<{
      /** the history element or body that will get replaced */
      historyElt: HTMLElement;
      /** the `XMLHttpRequest` that will retrieve the remote content for restoration */
      xhr: XMLHttpRequest;
      /** the path and query of the page being restored */
      path: string;
      /** the `swapSpec` to be used containing the defatul `swapStyle`='innerHTML' */
      swapSpec: { swapStyle?: string; [key: string]: unknown };
    }>,
  ) => void;

  /**
   * triggered on a unsuccessful remote retrieval
   * @see https://htmx.org/events/#htmx:historyCacheMissLoadError
   */
  ["htmx:historyCacheMissLoadError"]?: (
    evt: CustomEvent<{
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the path and query of the page being restored */
      path: string;
    }>,
  ) => void;

  /**
   * triggered on a successful remote retrieval
   * @see https://htmx.org/events/#htmx:historyCacheMissLoad
   */
  ["htmx:historyCacheMissLoad"]?: (
    evt: CustomEvent<{
      /** the history element or body that will get replaced */
      historyElt: HTMLElement;
      /** the XMLHttpRequest */
      xhr: XMLHttpRequest;
      /** the path and query of the page being restored */
      path: string;
      /** the response text that will be swapped in */
      response: string;
      /** the `swapSpec` to be used containing the defatul `swapStyle`='innerHTML' */
      swapSpec: { swapStyle?: string; [key: string]: unknown };
    }>,
  ) => void;

  /**
   * triggered when htmx handles a history restoration action
   * @see https://htmx.org/events/#htmx:historyRestore
   */
  ["htmx:historyRestore"]?: (
    evt: CustomEvent<{
      /** the path and query of the page being restored */
      path: string;
      /** set `true` if restore was a cache miss */
      cacheMiss?: boolean;
      /** with cache miss has the response text replaced */
      serverResponse?: string;
      /** with cache hit the cache details that was restored */
      item?: { content?: string; title?: string; [key: string]: unknown };
    }>,
  ) => void;

  /**
   * triggered before content is saved to the history cache
   * @see https://htmx.org/events/#htmx:beforeHistorySave
   */
  ["htmx:beforeHistorySave"]?: (
    evt: CustomEvent<{
      /** the path and query of the page being saved */
      path: string;
      /** the history element about to be saved */
      historyElt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered when new content is added to the DOM
   * @see https://htmx.org/events/#htmx:load
   */
  ["htmx:load"]?: (
    evt: CustomEvent<{
      /** the newly added element */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered when an element refers to a SSE event in its trigger, but no parent SSE source has been defined
   * @see https://htmx.org/events/#htmx:noSSESourceError
   */
  ["htmx:noSSESourceError"]?: (
    evt: CustomEvent<{
      /** the element with the bad SSE trigger */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered when an exception occurs during the onLoad handling in htmx
   * @see https://htmx.org/events/#htmx:onLoadError
   */
  ["htmx:onLoadError"]?: (
    evt: CustomEvent<{
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the element that triggered the request */
      elt: HTMLElement;
      /** the target of the request */
      target: HTMLElement;
      /** the exception that occurred */
      exception: unknown;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered after an out of band element as been swapped in
   * @see https://htmx.org/events/#htmx:oobAfterSwap
   */
  ["htmx:oobAfterSwap"]?: (
    evt: CustomEvent<{
      /** the swapped in element */
      elt: HTMLElement;
      /** if the content will be swapped (defaults to `true`) */
      shouldSwap: boolean;
      /** the target of the swap */
      target: HTMLElement;
      /** the response fragment */
      fragment: DocumentFragment | string;
    }>,
  ) => void;

  /**
   * triggered before an out of band element swap is done, allows you to configure the swap
   * @see https://htmx.org/events/#htmx:oobBeforeSwap
   */
  ["htmx:oobBeforeSwap"]?: (
    evt: CustomEvent<{
      /** the target of the swap */
      elt: HTMLElement;
      /** if the content will be swapped (defaults to `true`) */
      shouldSwap: boolean;
      /** the target of the swap */
      target: HTMLElement;
      /** the response fragment */
      fragment: DocumentFragment | string;
    }>,
  ) => void;

  /**
   * triggered when an out of band element does not have a matching ID in the current DOM
   * @see https://htmx.org/events/#htmx:oobErrorNoTarget
   */
  ["htmx:oobErrorNoTarget"]?: (
    evt: CustomEvent<{
      /** the element with the bad oob `id` */
      content: HTMLElement;
      /** the bad CSS selector */
      target: string;
    }>,
  ) => void;

  /**
   * triggered after a prompt is shown
   * @see https://htmx.org/events/#htmx:prompt
   */
  ["htmx:prompt"]?: (
    evt: CustomEvent<{
      /** the element that triggered the request */
      elt: HTMLElement;
      /** the target of the request */
      target: HTMLElement;
      /** the user response to the prompt */
      prompt: string;
    }>,
  ) => void;

  /**
   * triggered after a url is pushed into history
   * @see https://htmx.org/events/#htmx:pushedIntoHistory
   */
  ["htmx:pushedIntoHistory"]?: (
    evt: CustomEvent<{
      /** the path and query of the URL that has been pushed into history */
      path: string;
    }>,
  ) => void;

  /**
   * triggered after a url is replaced in history
   * @see https://htmx.org/events/#htmx:replacedInHistory
   */
  ["htmx:replacedInHistory"]?: (
    evt: CustomEvent<{
      /** the path and query of the URL that has been replaced in history */
      path: string;
    }>,
  ) => void;

  /**
   * triggered when an HTTP response error (non- 200 or 300 response code) occurs
   * @see https://htmx.org/events/#htmx:responseError
   */
  ["htmx:responseError"]?: (
    evt: CustomEvent<{
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the element that triggered the request */
      elt: HTMLElement;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered when a request is aborted
   * @see https://htmx.org/events/#htmx:sendAbort
   */
  ["htmx:sendAbort"]?: (
    evt: CustomEvent<{
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the element that triggered the request */
      elt: HTMLElement;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered when a network error prevents an HTTP request from happening
   * @see https://htmx.org/events/#htmx:sendError
   */
  ["htmx:sendError"]?: (
    evt: CustomEvent<{
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the element that triggered the request */
      elt: HTMLElement;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered when an error occurs with a SSE source
   * @see https://htmx.org/events/#htmx:sseError
   */
  ["htmx:sseError"]?: (
    evt: CustomEvent<{
      /** the element with the bad SSE source */
      elt: HTMLElement;
      /** the error */
      error: unknown;
      /** the SSE source */
      source: EventSource;
    }>,
  ) => void;

  /**
   * triggered when an error occurs during the swap phase
   * @see https://htmx.org/events/#htmx:swapError
   */
  ["htmx:swapError"]?: (
    evt: CustomEvent<{
      /** the `XMLHttpRequest` */
      xhr: XMLHttpRequest;
      /** the element that triggered the request */
      elt: HTMLElement;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered when an invalid target is specified
   * @see https://htmx.org/events/#htmx:targetError
   */
  ["htmx:targetError"]?: (
    evt: CustomEvent<{
      /** the element that triggered the request */
      elt: HTMLElement;
      /** the bad CSS selector */
      target: string;
    }>,
  ) => void;

  /**
   * triggered when a request timeout occurs
   * @see https://htmx.org/events/#htmx:timeout
   */
  ["htmx:timeout"]?: (
    evt: CustomEvent<{
      /** the element that dispatched the request */
      elt: HTMLElement;
      /** the XMLHttpRequest */
      xhr: XMLHttpRequest;
      /** the target of the request */
      target: HTMLElement;
      /** the configuration of the AJAX request */
      requestConfig: HtmxRequestConfig;
    }>,
  ) => void;

  /**
   * triggered before an element is validated
   * @see https://htmx.org/events/#htmx:validation:validate
   */
  ["htmx:validation:validate"]?: (
    evt: CustomEvent<{
      /** the element to be validated */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered when an element fails validation
   * @see https://htmx.org/events/#htmx:validation:failed
   */
  ["htmx:validation:failed"]?: (
    evt: CustomEvent<{
      /** the element that failed validation */
      elt: HTMLElement;
      /** the validation error message */
      message: string;
      /** the validity object, which contains properties specifying how validation failed */
      validity: ValidityState;
    }>,
  ) => void;

  /**
   * triggered when a request is halted due to validation errors
   * @see https://htmx.org/events/#htmx:validation:halted
   */
  ["htmx:validation:halted"]?: (
    evt: CustomEvent<{
      /** the element that triggered the request */
      elt: HTMLElement;
      /** an array of error objects with the invalid elements and errors associated with them */
      errors: Array<{
        elt: HTMLElement;
        message?: string;
        validity?: ValidityState;
      }>;
    }>,
  ) => void;

  /**
   * triggered when an ajax request aborts
   * @see https://htmx.org/events/#htmx:xhr:abort
   */
  ["htmx:xhr:abort"]?: (
    evt: CustomEvent<{
      /** the element that triggered the request */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered when an ajax request ends
   * @see https://htmx.org/events/#htmx:xhr:loadend
   */
  ["htmx:xhr:loadend"]?: (
    evt: CustomEvent<{
      /** the element that triggered the request */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered when an ajax request starts
   * @see https://htmx.org/events/#htmx:xhr:loadstart
   */
  ["htmx:xhr:loadstart"]?: (
    evt: CustomEvent<{
      /** the element that triggered the request */
      elt: HTMLElement;
    }>,
  ) => void;

  /**
   * triggered periodically during an ajax request that supports progress events
   * @see https://htmx.org/events/#htmx:xhr:progress
   */
  ["htmx:xhr:progress"]?: (
    evt: CustomEvent<{
      /** the element that triggered the request */
      elt: HTMLElement;
    }>,
  ) => void;
}
