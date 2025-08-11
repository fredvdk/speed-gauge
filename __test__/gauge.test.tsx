/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Gauge from '../app/components/Gauge';

describe('Gauge component', () => {
    it('renders without crashing', () => {
        render(<Gauge initialValue={50} />);
        // Find the value in the main display container, not in SVG labels
        const valueDiv = screen.getByText(/50/, { selector: 'div' });
        expect(valueDiv).toBeInTheDocument();
    });

    it('displays the correct value and unit', () => {
        render(<Gauge initialValue={75} unit="km/h" />);
        expect(screen.getByText(/75 km\/h/)).toBeInTheDocument();
    });

    it('handles edge case values', () => {
        render(<Gauge initialValue={0} unit="mph" />);
        expect(screen.getByText(/0 mph/)).toBeInTheDocument();

        render(<Gauge initialValue={100} unit="mph" />);
        expect(screen.getByText(/100 mph/)).toBeInTheDocument();
    });
});