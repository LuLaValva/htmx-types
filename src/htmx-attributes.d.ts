type HxOn = Record<`hx-on${string}`, AttrString>;

/**
 * All attributes from [core attribute reference](https://htmx.org/reference/#attributes) and [additional attribute reference](https://htmx.org/reference/#attributes-additional)
 */
export interface HtmxAttributes extends HxOn {
  /**
   * issues a GET to the specified URL
   * @see https://htmx.org/attributes/hx-get/
   */
  ["hx-get"]?: AttrUrlString;

  /**
   * issues a POST to the specified URL
   * @see https://htmx.org/attributes/hx-post/
   */
  ["hx-post"]?: AttrUrlString;

  /**
   * push a URL into the browser location bar to create history
   * @see https://htmx.org/attributes/hx-push-url/
   */
  ["hx-push-url"]?: AttrBooleanString | (string & {});

  /**
   * select content to swap in from a response
   * @see https://htmx.org/attributes/hx-select/
   */
  ["hx-select"]?: AttrQuerySelectorString;

  /**
   * select content to swap in from a response, somewhere other than the target (out of band)
   * @see https://htmx.org/attributes/hx-select-oob/
   */
  ["hx-select-oob"]?: AttrQuerySelectorString;

  /**
   * controls how content will swap in (`outerHTML`, `beforeend`, `afterend`, …)
   * @see https://htmx.org/attributes/hx-swap/
   */
  ["hx-swap"]?: AttrHxSwap;

  /**
   * mark element to swap in from a response (out of band)
   * @see https://htmx.org/attributes/hx-swap-oob/
   */
  ["hx-swap-oob"]?: AttrHxSwap;

  /**
   * specifies the target element to be swapped
   * @see https://htmx.org/attributes/hx-target/
   */
  ["hx-target"]?: AttrHxTarget;

  /**
   * specifies the event that triggers the request
   * @see https://htmx.org/attributes/hx-trigger/
   */
  ["hx-trigger"]?: "every " | AttrUnionString;

  /**
   * add values to submit with the request (JSON format)
   * @see https://htmx.org/attributes/hx-vals/
   */
  ["hx-vals"]?: AttrJsonString;

  /**
   * add progressive enhancement for links and forms
   * @see https://htmx.org/attributes/hx-boost/
   */
  ["hx-boost"]?: AttrBooleanString;

  /**
   * shows a `confirm()` dialog before issuing a request
   * @see https://htmx.org/attributes/hx-confirm/
   */
  ["hx-confirm"]?: AttrString;

  /**
   * issues a DELETE to the specified URL
   * @see https://htmx.org/attributes/hx-delete/
   */
  ["hx-delete"]?: AttrUrlString;

  /**
   * disables htmx processing for the given node and any children nodes
   * @see https://htmx.org/attributes/hx-disable/
   */
  ["hx-disable"]?: AttrBoolean;

  /**
   * adds the disabled attribute to the specified elements while a request is in flight
   * @see https://htmx.org/attributes/hx-disabled-elt/
   */
  ["hx-disabled-elt"]?: AttrHxTarget;

  /**
   * control and disable automatic attribute inheritance for child nodes
   * @see https://htmx.org/attributes/hx-disinherit/
   */
  ["hx-disinherit"]?: "*" | "hx-" | AttrUnionString;

  /**
   * changes the request encoding type
   * @see https://htmx.org/attributes/hx-encoding/
   */
  ["hx-encoding"]?: "multipart/form-data" | AttrMissing;

  /**
   * extensions to use for this element
   * @see https://htmx.org/attributes/hx-ext/
   */
  ["hx-ext"]?: "ignore:" | AttrUnionString;

  /**
   * adds to the headers that will be submitted with the request
   * @see https://htmx.org/attributes/hx-headers/
   */
  ["hx-headers"]?: AttrJsonString;

  /**
   * prevent sensitive data being saved to the history cache
   * @see https://htmx.org/attributes/hx-history/
   */
  ["hx-history"]?: "false" | AttrMissing;

  /**
   * the element to snapshot and restore during history navigation
   * @see https://htmx.org/attributes/hx-history-elt/
   */
  ["hx-history-elt"]?: AttrBoolean;

  /**
   * include additional data in requests
   * @see https://htmx.org/attributes/hx-include/
   */
  ["hx-include"]?: AttrHxCssTarget;

  /**
   * the element to put the `htmx-request` class on during the request
   * @see https://htmx.org/attributes/hx-indicator/
   */
  ["hx-indicator"]?: AttrQuerySelectorString;

  /**
   * control and enable automatic attribute inheritance for child nodes if it has been disabled by default
   * @see https://htmx.org/attributes/hx-inherit/
   */
  ["hx-inherit"]?: "*" | "hx-" | AttrUnionString;

  /**
   * filters the parameters that will be submitted with a request
   * @see https://htmx.org/attributes/hx-params/
   */
  ["hx-params"]?: "*" | "none" | "not " | AttrUnionString;

  /**
   * issues a PATCH to the specified URL
   * @see https://htmx.org/attributes/hx-patch/
   */
  ["hx-patch"]?: AttrUrlString;

  /**
   * specifies elements to keep unchanged between requests
   * @see https://htmx.org/attributes/hx-preserve/
   */
  ["hx-preserve"]?: "true" | AttrBoolean;

  /**
   * shows a `prompt()` before submitting a request
   * @see https://htmx.org/attributes/hx-prompt/
   */
  ["hx-prompt"]?: AttrString;

  /**
   * issues a PUT to the specified URL
   * @see https://htmx.org/attributes/hx-put/
   */
  ["hx-put"]?: AttrUrlString;

  /**
   * replace the URL in the browser location bar
   * @see https://htmx.org/attributes/hx-replace-url/
   */
  ["hx-replace-url"]?: AttrBooleanString | AttrUrlString;

  /**
   * configures various aspects of the request
   * @see https://htmx.org/attributes/hx-request/
   */
  ["hx-request"]?: AttrJsonString;

  /**
   * control how requests made by different elements are synchronized
   * @see https://htmx.org/attributes/hx-sync/
   */
  ["hx-sync"]?: AttrQuerySelectorString;

  /**
   * force elements to validate themselves before a request
   * @see https://htmx.org/attributes/hx-validate/
   */
  ["hx-validate"]?: "true" | AttrBoolean;

  /**
   * adds values dynamically to the parameters to submit with the request (deprecated, please use `hx-vals`)
   * @see https://htmx.org/attributes/hx-vars/
   */
  ["hx-vars"]?: AttrString;
}

type AttrMissing = undefined | null | false;
type AttrBoolean = true | AttrMissing;
type AttrString = string | AttrMissing;
type AttrUnionString = (string & {}) | AttrMissing;
type AttrBooleanString = "true" | "false" | AttrMissing;
type AttrUrlString = "/" | "./" | "../" | AttrUnionString;
type AttrQuerySelectorString = "#" | "." | AttrUnionString;
type AttrJsonString = "js:" | "javascript:" | '{"' | AttrUnionString;
type AttrHxSwap =
  | "innerHTML"
  | "outerHTML"
  | "beforebegin"
  | "afterbegin"
  | "beforeend"
  | "afterend"
  | "delete"
  | "none"
  | "morph"
  | "morphdom"
  | AttrMissing;
type AttrHxTarget =
  | "this"
  | "next"
  | "previous"
  // spaces added because these terms are never used alone; only for autocomplete
  | "closest "
  | "find "
  | AttrUnionString;
type AttrHxCssTarget =
  | "this"
  // spaces added because these terms are never used alone; only for autocomplete
  | "next "
  | "previous "
  | "closest "
  | "find "
  | AttrUnionString;
