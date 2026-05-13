import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { useConfirmationDialog } from './confirmation-dialog.hook';
import { createEmptyLookup } from '#common/models/lookup';

describe('useConfirmationDialog', () => {
    
    it('isOpen should be false by default', () => {
        // Arrange 
        // Act
        const { result } = renderHook(() => useConfirmationDialog());

        // Assert
        expect(result.current.isOpen).toBe(false);
    });

    it('itemToDelete should be empty by default', () => {
        // Arrange 
        // Act
        const { result } = renderHook(() => useConfirmationDialog());
        // Assert
        expect(result.current.itemToDelete).toEqual(createEmptyLookup());
    });

    it('when onAccept is called, the itemToDelete should be cleared', () => {
        // Arrange
        const itemToDelete = { id: '1', name: 'Item 1' };
        // Act
        const { result } = renderHook(() => useConfirmationDialog());

        act(() => {
            result.current.onOpenDialog(itemToDelete); 
        });

        act(() => {
            result.current.onAccept();
        });

        // Assert
        expect(result.current.itemToDelete).toEqual(createEmptyLookup());

    });

    it('when onOpenDialog is called, isOpen should be true and itemToDelete should be set', () => {
        // Arrange
        const itemToDelete = { id: '1', name: 'Item 1' };
        // Act
        const { result } = renderHook(() => useConfirmationDialog());

        act(() => {
            result.current.onOpenDialog(itemToDelete);
        });

        // Assert
        expect(result.current.isOpen).toBe(true);
        expect(result.current.itemToDelete).toEqual(itemToDelete);
    });

    it('when onClose is called, isOpen should be false', () => {
        // Arrange
        const itemToDelete = { id: '1', name: 'Item 1' };
        // Act
        const { result } = renderHook(() => useConfirmationDialog());
        act(() => {
            result.current.onOpenDialog(itemToDelete);
        });

        act(() => {
            result.current.onClose();
        });

        // Assert
        expect(result.current.isOpen).toBe(false);

    });

});