import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmationDialogComponent } from './confirmation-dialog.component';
import { vi } from 'vitest';

const props: React.ComponentProps<typeof ConfirmationDialogComponent> = {
  isOpen: true,
  onAccept: vi.fn(),
  onClose: vi.fn(),
  title: 'Eliminar Empleado',
  labels: {
    closeButton: 'Cancelar',
    acceptButton: 'Aceptar',
  },
  children: <p>¿Seguro que quiere borrar a ...?</p>,
};

describe('ConfirmationDialogComponent component specs', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it('The dialog should display when isOpen is true', () => {
    // Arrange
    // Act
    render(<ConfirmationDialogComponent {...props} />);
    const dialog = screen.getByRole('dialog');

    // Assert
    expect(dialog).toBeInTheDocument();
  });

  it('The dialog should not be displayed when isOpen is false', () => {
    // Arrange
    const propsWithoutDialog = { ...props, isOpen: false };
    // Act
    render(<ConfirmationDialogComponent {...propsWithoutDialog} />);
    const dialog = screen.queryByRole('dialog');

    // Assert
    expect(dialog).not.toBeInTheDocument();
  });

  it('Should call onAccept  and onClose when accept button is clicked', async () => {
    // Arrange
    // Act
    render(<ConfirmationDialogComponent {...props} />);
    const acceptButton = screen.getByRole('button', { name: /Aceptar/i });

    await userEvent.click(acceptButton);

    // Assert
    expect(props.onAccept).toHaveBeenCalled();
    expect(props.onClose).toHaveBeenCalled();
  });

  it('Should call onClose when close button is clicked', async () => {
    // Arrange
    // Act
    render(<ConfirmationDialogComponent {...props} />);
    const closeButton = screen.getByRole('button', { name: /Cancelar/i });

    await userEvent.click(closeButton);

    // Assert
    expect(props.onClose).toHaveBeenCalled();
  });

  it('The dialog should display the correct title', () => {
    // Arrange
    // Act
    render(<ConfirmationDialogComponent {...props} />);
    const title = screen.getByText(/Eliminar Empleado/i);

    // Assert
    expect(title).toBeInTheDocument();
  });

  it('The accept button should display the correct label', () => {
    // Arrange
    // Act
    render(<ConfirmationDialogComponent {...props} />);
    const acceptButton = screen.getByRole('button', { name: /Aceptar/i });

    // Assert
    expect(acceptButton).toBeInTheDocument();
  });

  it('The close button should display the correct label', () => {
    // Arrange
    // Act
    render(<ConfirmationDialogComponent {...props} />);
    const closeButton = screen.getByRole('button', { name: /Cancelar/i });

    // Assert
    expect(closeButton).toBeInTheDocument();
  });

  it('The dialog should display the correct child content', () => {
    // Arrange
    // Act
    render(<ConfirmationDialogComponent {...props} />);
    const childContent = screen.getByText('¿Seguro que quiere borrar a ...?');

    // Assert
    expect(childContent).toBeInTheDocument();
  });
});
