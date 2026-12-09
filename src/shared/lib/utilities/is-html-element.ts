const isHtmlElement = (candidate: unknown): candidate is HTMLElement => {
    return candidate instanceof HTMLElement;
};

export { isHtmlElement };
