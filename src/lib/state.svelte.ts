export type Mode = 'qrcode' | 'barcode';
export type Code = 'a' | 'b' | 'c' | 'xa' | 'xb' | 'xc' | 'e244' | 'e245' | 'inslagscan' | 'vraag248'

interface State {
	mode: Mode;
	selectedCode: Code | null
}

export const appState: State = $state({
	mode: 'qrcode',
	selectedCode: null
});

export function toggleMode(x: Mode) {
	appState.mode = x;
}

export function selectCode(x: Code) {
	appState.selectedCode = x;
}
