function prefixedPrint(str: string) {
	const prefix = str;

	return (message: string) => {
		print(`${prefix} ${message}`);
	};
}

export default prefixedPrint;
