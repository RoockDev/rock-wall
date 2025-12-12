import { render, screen } from '@testing-library/react'
import Playlist from '../components/Playlist'

describe('Componente Playlist', () => {
  test('Muestra la lista de canciones iniciales', () => {
    render(<Playlist />)
    
    // Verificamos que salgan nuestros clásicos
    expect(screen.getByText(/Hells Bells/i)).toBeInTheDocument()
    expect(screen.getByText(/Given the Dog a Bone/i)).toBeInTheDocument()
  })

  test('Las canciones tienen el atributo draggable', () => {
    render(<Playlist />)
    // Busca el texto de Queen y mira su elemento padre
    const cancionAcdc = screen.getByText(/Hells Bells/i).closest('.cancion-item')
    
    // Verificamos que sea arrastrable
    expect(cancionAcdc).toHaveAttribute('draggable', 'true')
  })
})