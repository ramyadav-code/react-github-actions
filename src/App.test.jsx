import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom';
import App from './App';

describe('App Component', () => {
    it('renders main heading properly', () => {
        render(<App />);
        const h1Element = screen.getByText(/Vite \+ React code step by step/i);
        expect(h1Element).toBeInTheDocument();
    });

    it('renders subheading properly', () => {
        render(<App />);
        const h2Element = screen.getByText(/React github actions/i);
        expect(h2Element).toBeInTheDocument();
    });
});