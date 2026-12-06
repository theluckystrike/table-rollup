import { afterEach, describe, expect, it, vi } from 'vitest';
import { RollupView } from '../src/view';
import { rollup } from '../src/table';

const notes = [{ path: 'Notes/meet-1.md', markdown: '| Item | Owner |\n|---|---|\n| Write spec | Ann |\n| Review budget | Ben |\n' }];

function makeView() {
	const el = document.createElement('div');
	document.body.appendChild(el);
	const plugin = { views: new Set(), settings: { debounceMs: 300 } };
	const view = new RollupView({} as never, el, plugin as never);
	return { view, el, draw: (find: string) => (view as never as { draw: (r: unknown, o: unknown) => void }).draw(rollup(notes, { find }), { ...view.options(), find }) };
}

afterEach(() => {
	document.body.empty();
	vi.useRealTimers();
});

describe('find box in the view', () => {
	it('tells that no row holds the find text, not that the notes have no rows', () => {
		const { el, draw } = makeView();
		draw('zzz');
		const text = el.querySelector('.table-rollup-empty')?.textContent ?? '';
		expect(text).not.toContain('No note in this base has');
		expect(text).toContain('zzz');
		expect(el.querySelector('.table-rollup-find-input')).not.toBeNull();
	});

	it('keeps the text that the user types when a live update draws the view again', () => {
		const { el, draw } = makeView();
		draw('');
		const input = el.querySelector<HTMLInputElement>('.table-rollup-find-input')!;
		input.focus();
		input.value = 'bud';
		draw('');
		const next = el.querySelector<HTMLInputElement>('.table-rollup-find-input')!;
		expect(next).not.toBe(input);
		expect(next.value).toBe('bud');
		expect(document.activeElement).toBe(next);
	});

	it('does not write the find text after the view unloads', () => {
		vi.useFakeTimers();
		const { view, el, draw } = makeView();
		view.load();
		draw('');
		const set = vi.spyOn(view.config, 'set');
		const input = el.querySelector<HTMLInputElement>('.table-rollup-find-input')!;
		input.value = 'bud';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		view.unload();
		vi.advanceTimersByTime(500);
		expect(set).not.toHaveBeenCalled();
	});

	it('clears the find input on Escape and cancels pending debounce', () => {
		vi.useFakeTimers();
		const { view, el, draw } = makeView();
		draw('bud');
		const set = vi.spyOn(view.config, 'set');
		const input = el.querySelector<HTMLInputElement>('.table-rollup-find-input')!;
		input.value = 'budget';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		const evt = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
		input.dispatchEvent(evt);
		expect(evt.defaultPrevented).toBe(true);
		expect(input.value).toBe('');
		expect(set).toHaveBeenCalledWith('rollupFind', '');
		expect(el.querySelector('.table-rollup-count')?.getAttribute('aria-live')).toBe('polite');
	});
});

describe('keyboard column sorting', () => {
	it('cycles sort when pressing Enter or Space on a focused column header', () => {
		const { view, el, draw } = makeView();
		draw('');
		const set = vi.spyOn(view.config, 'set');
		const th = el.querySelector<HTMLTableCellElement>('thead th:nth-child(2)')!;
		expect(th.getAttribute('tabindex')).toBe('0');
		expect(th.getAttribute('scope')).toBe('col');
		expect(th.getAttribute('aria-label')).toBe('Sort by Item');
		const enter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
		th.dispatchEvent(enter);
		expect(enter.defaultPrevented).toBe(true);
		expect(set).toHaveBeenCalledWith('rollupSort', { column: 'Item', dir: 'asc' });

		const space = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
		th.dispatchEvent(space);
		expect(space.defaultPrevented).toBe(true);
	});

	it('adds toolbar and live status ARIA attributes and keyboard-accessible Pro hint', () => {
		const { view, el, draw } = makeView();
		vi.spyOn(view.config, 'get').mockImplementation((k: string) => (k === 'summary' ? 'sum' : undefined));
		draw('');
		const bar = el.querySelector('.table-rollup-bar');
		expect(bar?.getAttribute('role')).toBe('toolbar');
		expect(bar?.getAttribute('aria-label')).toBe('Table rollup controls');
		const count = el.querySelector('.table-rollup-count');
		expect(count?.getAttribute('role')).toBe('status');
		const hint = el.querySelector<HTMLElement>('.table-rollup-pro-hint');
		expect(hint).not.toBeNull();
		expect(hint?.getAttribute('role')).toBe('button');
		expect(hint?.getAttribute('tabindex')).toBe('0');
		const enter = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
		hint!.dispatchEvent(enter);
		expect(enter.defaultPrevented).toBe(true);

		draw('no-match-zzz');
		const empty = el.querySelector('.table-rollup-empty');
		expect(empty?.getAttribute('role')).toBe('status');
		expect(empty?.getAttribute('aria-live')).toBe('polite');
	});
});

describe('links in cells', () => {
	function drawCell(cell: string): HTMLElement {
		const el = document.createElement('div');
		document.body.appendChild(el);
		const plugin = { views: new Set(), settings: { debounceMs: 300 } };
		const view = new RollupView({} as never, el, plugin as never);
		const md = `| Item |\n|---|\n| ${cell} |\n`;
		(view as never as { draw: (r: unknown, o: unknown) => void }).draw(rollup([{ path: 'a.md', markdown: md }]), view.options());
		return el;
	}

	it('draws the row when a link target holds a percent sign that is not an escape', () => {
		const el = drawCell('[Q3 report](Q3-100%.md)');
		const a = el.querySelector('tbody td:not(.table-rollup-source) a');
		expect(a?.textContent).toBe('Q3 report');
		expect(a?.getAttribute('data-href')).toBe('Q3-100%.md');
	});

	it('does not make a clickable link from a javascript, vbscript or data URL', () => {
		for (const href of ['javascript:alert(1)', 'JavaScript:alert(1)', 'vbscript:x', 'data:text/html,x']) {
			const el = drawCell(`[click](${href})`);
			const td = el.querySelector('tbody td:not(.table-rollup-source)')!;
			expect(td.querySelector('a')).toBeNull();
			expect(td.textContent).toBe('click');
			el.remove();
		}
	});

	it('keeps web links as external links', () => {
		const el = drawCell('[site](https://example.com/a)');
		const a = el.querySelector<HTMLAnchorElement>('a.external-link');
		expect(a?.getAttribute('href')).toBe('https://example.com/a');
	});
});

describe('clear sort and find', () => {
	it('hides the Reset button when neither sort nor find is active', () => {
		const { view, el, draw } = makeView();
		draw('');
		expect(el.querySelector('.table-rollup-reset')).toBeNull();
		expect(view.hasSortOrFind()).toBe(false);
		const set = vi.spyOn(view.config, 'set');
		expect(view.clearSortAndFind()).toBe(false);
		expect(set).not.toHaveBeenCalled();
	});

	it('shows the Reset button when find or sort is active and clears both on click', () => {
		vi.useFakeTimers();
		const { view, el } = makeView();
		vi.spyOn(view.config, 'get').mockImplementation((k: string) => {
			if (k === 'rollupSort') return { column: 'Item', dir: 'asc' };
			if (k === 'rollupFind') return 'bud';
			return undefined;
		});
		const opts = view.options();
		(view as never as { draw: (r: unknown, o: unknown) => void }).draw(rollup(notes, opts), opts);
		expect(view.hasSortOrFind()).toBe(true);
		const reset = el.querySelector<HTMLButtonElement>('[data-testid="table-rollup-reset"]');
		expect(reset).not.toBeNull();
		expect(reset?.getAttribute('aria-label')).toBe('Clear sort and find');

		const set = vi.spyOn(view.config, 'set');
		const input = el.querySelector<HTMLInputElement>('.table-rollup-find-input')!;
		input.value = 'budget';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		reset!.click();

		expect(input.value).toBe('');
		expect(set).toHaveBeenCalledWith('rollupSort', null);
		expect(set).toHaveBeenCalledWith('rollupFind', '');
		vi.advanceTimersByTime(500);
		expect(set).toHaveBeenCalledTimes(2);
	});

	it('detects sort-only state in hasSortOrFind', () => {
		const { view } = makeView();
		vi.spyOn(view.config, 'get').mockImplementation((k: string) => (k === 'rollupSort' ? { column: 'Owner', dir: 'desc' } : undefined));
		expect(view.hasSortOrFind()).toBe(true);
	});
});
