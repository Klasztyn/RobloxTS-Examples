function prefixedPrint(str: string): (message: string) => void {
	const prefix = str;

	return (message: string) => {
		print(`${prefix} ${message}`);
	};
}

export { prefixedPrint };
