import { describe, test, expect } from "vitest"
import { render, screen, cleanup } from "@testing-library/react"
import userEvent from "@testing-library/user-event";
import Szavak from "./Szavak";

describe("<Szavak /> tesztje", ()=>{
    test("Hét szó", () =>{
        render(<Szavak />); // a screen objektumban "jelenik" meg!

        expect(screen.getByTestId("szavak").childElementCount).toBe(7)
        cleanup();
    })
    test("Hozzáad", async ()=>{
        let ujSzo = ""
        function mockAddSzo(szo){
            ujSzo = szo
        }
        render(<Szavak addSzo={mockAddSzo}/>)
        const user = userEvent.setup();
        await user.click(screen.getByText("láb"))
        expect(ujSzo).toBe("láb")
        cleanup()
    })
    describe("<Papír /> tesztje(i)", () => {
        test("", () => {
            
        })
    })
})
