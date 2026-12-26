interface CodeInfo {
	id: string;
	displayName: string;
	encodedString: string;
}

export const codeData: { [key: string]: CodeInfo } = {
	a: { id: "a", displayName: "Zone A", encodedString: "H244-101-001 HAND WA-2-002" },
	b: { id: "b", displayName: "Zone B", encodedString: "H245-101-001 HAND WA-2-004" },
	c: { id: "c", displayName: "Zone C", encodedString: "H245-121-001 HAND WA-2-006" },
	xa: { id: "xa", displayName: "Zone X-A", encodedString: "H244-201-001 Hand WA-2-003" },
	xb: { id: "xb", displayName: "Zone X-B", encodedString: "H245-101-001 Hand WA-2-010" },
	xc: { id: "xc", displayName: "Zone X-C", encodedString: "H245-121-001 Hand WA-2-011" },
	e244: { id: "exception_244", displayName: "H244 Exception", encodedString: "H244-EXCEPTION-01" },
	e245: { id: "exception_245", displayName: "H245_Exception", encodedString: "H245-EXCEPTION-01" },
	inslag: { id: "inslagscan", displayName: "", encodedString: "H248-002A" },
	vraag248: { id: "vraagtekenspoor", displayName: "Vraagtekenspoor", encodedString: "H248-VRAAGTEKENSPOOR" }
}

export const codeDataIds = Object.keys(codeData)
export type CodeDataIdUnion = typeof codeDataIds[number]


// https://www.barcodesvg.com/ height 120
// https://www.qrcode-monkey.com/