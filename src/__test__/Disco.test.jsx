import { render,screen } from "@testing-library/react";
import Disco from '../components/Disco'
import { describe, expect, test } from "vitest";

describe('Componente Disco', () =>{
    test('Se renderiza correctamente con el titutlo de AC/DC', () => {
        //renderizamos el componente virtualmente
        render(<Disco/>)

        //Buscamos el texto si aparece en pantalla
        const titulo = screen.getByText("AC/DC - Back in Black")

        //afirmamos que debe de estar en el documento
        expect(titulo).toBeInTheDocument()

    })

    test('Muestra la imagen del álbum', () => {
        render(<Disco/>)
        //buscamos la imagen por su texto alternativo (alt)
        const imagen = screen.getByRole('img', {name: /portada de disco/i})
        expect(imagen).toBeInTheDocument()
    })
})