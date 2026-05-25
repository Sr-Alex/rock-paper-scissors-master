const ELEMENT_TYPE = {
	TEXT_ELEMENT: "TEXT_ELEMENT",
};

const isChildrenProperty = (key) => key === "children";

export function createElement(type, props, ...children) {
	return {
		type,
		props: {
			...props,
			children: children.map((child) => {
				return typeof child == "object"
					? child
					: createTextElement(child);
			}),
		},
	};
}

export function createTextElement(text) {
	return {
		type: "TEXT_ELEMENT",
		props: {
			nodeValue: text,
			children: [],
		},
	};
}

export function updateElement(domElement, prevProps, nextProps) {
	if (!prevProps || !nextProps) return;
	Object.keys(prevProps)
		.filter((k) => !isChildrenProperty(k))
		.forEach((key) => {
			if (!Object.hasOwn(nextProps, key)) {
				domElement[key] = "";
			}
		});

	Object.keys(nextProps)
		.filter((k) => !isChildrenProperty(k))
		.forEach((key) => {
			if (prevProps[key] !== nextProps[key]) {
				domElement[key] = nextProps[key];
			}
		});
}

export function render(element, container) {
	if (!Object.hasOwn(element, "type") || !container) return;

	const domElement =
		element.type === ELEMENT_TYPE.TEXT_ELEMENT
			? document.createTextNode(element.props.nodeValue)
			: document.createElement(element.type);

	Object.keys(element.props)
		.filter((k) => !isChildrenProperty(k))
		.forEach((name) => (domElement[name] = element.props[name]));

	if (element.props.children)
		element.props.children.forEach((child) => render(child, domElement));

	return container.appendChild(domElement);
}
