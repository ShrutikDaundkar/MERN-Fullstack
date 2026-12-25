// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import MyComponents from '../components/Mycomponents';

describe('MyComponent', () => {

    it('should display welcome message', () => {

        render(<MyComponents />);

        expect(
            screen.getByText('Hello, Transflower!')
        ).toBeInTheDocument();

    });

});