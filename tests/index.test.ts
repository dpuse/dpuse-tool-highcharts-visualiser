// @vitest-environment happy-dom

// ── External Dependencies & Registrations
import { describe, expect, it, vi } from 'vitest';

// ── DPUse Framework
import type { PresentationVisualContentConfig } from '@dpuse/dpuse-shared';

// ── Local Framework
import { Tool } from '@/index';

// ── Constants ────────────────────────────────────────────────────────────────────────────────────────────────────────

const CONTENT_CONFIG: PresentationVisualContentConfig = {
    data: {
        dimension: { values: [{ label: { text: 'January' } }, { label: { text: 'February' } }] },
        measures: [
            { id: 'opening', name: 'Opening', values: [[1], [2]] },
            { id: 'closing', name: 'Closing', values: [[3], [4]] }
        ]
    },
    title: { text: 'Headcount' }
};

// ── Tests ────────────────────────────────────────────────────────────────────────────────────────────────────────────

describe('Tool', () => {
    it('draws a cartesian chart of the type asked for, with a series for each measure', async () => {
        const view = await new Tool().renderCartesianChart(CONTENT_CONFIG, createContainer(), { typeId: 'areaSpline' });

        expect(view.vendorId).toBe('highcharts');
        expect(view.chart.series.map((series) => [series.type, series.name])).toEqual([
            ['areaspline', 'Opening'],
            ['areaspline', 'Closing']
        ]);
    });

    it('draws a polar chart of the type asked for', async () => {
        const view = await new Tool().renderPolarChart(CONTENT_CONFIG, createContainer(), { typeId: 'column' });

        expect(view.chart.options.chart?.polar).toBe(true);
        expect(view.chart.series.map((series) => series.type)).toEqual(['column', 'column']);
    });

    it('draws a range chart as one series spanning the first two measures, on its side for bars', async () => {
        const view = await new Tool().renderRangeChart(CONTENT_CONFIG, createContainer(), { typeId: 'bar' });

        expect(view.chart.series.map((series) => series.type)).toEqual(['columnrange']);
        expect(view.chart.options.chart?.inverted).toBe(true);
    });

    it('draws a period flow boundaries chart as a waterfall', async () => {
        const view = await new Tool().renderPeriodFlowBoundaries(CONTENT_CONFIG, createContainer());

        expect(view.chart.series.map((series) => series.type)).toEqual(['waterfall', 'waterfall']);
    });

    it('draws a chart from Highcharts’ own options, and calls back once it is drawn', async () => {
        const callback = vi.fn();

        const view = await new Tool().render({ series: [{ data: [1, 2], type: 'line' }], title: { text: 'Raw' } }, createContainer(), undefined, callback);

        expect(view.chart.options.title?.text).toBe('Raw');
        expect(callback).toHaveBeenCalledOnce();
    });

    it('removes the chart from its container when the view is destroyed', async () => {
        const container = createContainer();
        const view = await new Tool().renderCartesianChart(CONTENT_CONFIG, container, { typeId: 'line' });
        expect(container.childElementCount).toBeGreaterThan(0);

        view.destroy();

        expect(container.childElementCount).toBe(0);
    });

    it('marks the page with the colour mode, which charts already drawn follow', () => {
        new Tool().setColorMode('dark');
        expect([...document.documentElement.classList]).toEqual(['highcharts-dark']);

        new Tool().setColorMode('light');
        expect([...document.documentElement.classList]).toEqual(['highcharts-light']);
    });
});

// ── Helpers ──────────────────────────────────────────────────────────────────────────────────────────────────────────

function createContainer(): HTMLElement {
    const container = document.createElement('div');
    document.body.append(container);
    return container;
}
