interface CodeInfo {
	displayName: string;
	qrcodePath: string;
	barcodePath: string | string[];
	encodedString: string;
}

export const codeData: { [key: string]: CodeInfo } = {
	a: { displayName: "Zone A", qrcodePath: "a", barcodePath: ["location", "hand", "wa_2_002"], encodedString: "H244-101-001\nHAND\nWA-2-002" },
	b: { displayName: "Zone B", qrcodePath: "b", barcodePath: ["location", "hand", "wa_2_004"], encodedString: "H245-101-001\nHAND\nWA-2-004" },
	c: { displayName: "Zone C", qrcodePath: "c", barcodePath: ["location", "hand", "wa_2_006"], encodedString: "H245-121-001\nHAND\nWA-2-006" },
	xa: { displayName: "Zone X-A", qrcodePath: "xa", barcodePath: ["location", "hand", "wa_2_003"], encodedString: "H244-201-001\nHand\nWA-2-003" },
	xb: { displayName: "Zone X-B", qrcodePath: "xb", barcodePath: ["location", "hand", "wa_2_010"], encodedString: "H245-101-001\nHand\nWA-2-010" },
	xc: { displayName: "Zone X-C", qrcodePath: "xc", barcodePath: ["location", "hand", "wa_2_011"], encodedString: "H245-121-001\nHand\nWA-2-011" },
	e244: { displayName: "H244 Exception", qrcodePath: "e244", barcodePath: "e244", encodedString: "H244-EXCEPTION-01" },
	e245: { displayName: "H245_Exception", qrcodePath: "e245", barcodePath: "e245", encodedString: "H245-EXCEPTION-01" },
	inslagscan: { displayName: "Inslagscan", qrcodePath: "inslagscan", barcodePath: "inslagscan", encodedString: "H248-002A" },
	vraag248: { displayName: "Vraagtekenspoor", qrcodePath: "vraag248", barcodePath: "vraag248", encodedString: "H248-VRAAGTEKENSPOOR" }
}

export const codeDataIds = Object.keys(codeData)
export type CodeDataIdUnion = typeof codeDataIds[number]


// https://www.barcodesvg.com/ height 120
// https://www.qrcode-monkey.com/