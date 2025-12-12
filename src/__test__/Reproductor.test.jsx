import { render, screen, fireEvent } from '@testing-library/react'
import Reproductor from '../components/Reproductor'

describe('Componente Reproductor', () => {
  test('Empieza mostrando el botón de PLAY', () => {
    render(<Reproductor />)
    
    const boton = screen.getByText(/PLAY/i)
    expect(boton).toBeInTheDocument()
  })

  test('Cambia a PAUSE cuando hacemos clic', () => {
    render(<Reproductor />)
    
    const boton = screen.getByRole('button')
    
    
    fireEvent.click(boton)
    
   E
    expect(screen.getByText(/PAUSE/i)).toBeInTheDocument()
    
    
    expect(screen.getByText(/Sonando: Hell Bells/i)).toBeInTheDocument()
  })
})