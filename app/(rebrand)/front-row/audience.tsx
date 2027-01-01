/**
 * The people in The Front Row, from behind (Stephanie, Jan 1, 2027: "Should it be a person outline or something
 * less AI looking?"). Each one is drawn on their own: no two share a head, hair or shoulders. Drawn for a seat
 * 128 wide, whose top edge sits at y 118, so the seat back hides everything below that. `lean` tips the whole
 * person toward the next seat.
 */
type Person = { lean?: string; art: React.ReactNode }

/** By seat, counted from the middle. Seat 0 is the empty one. */
export const PEOPLE: Record<number, Person> = {
  // Beanie, hood down.
  [-4]: {
    lean: 'rotate(4 70 150)',
    art: (
      <>
        <path className="c2" d="M4 172C3 138 12 122 34 116L54 104H88L106 114C128 121 137 140 136 172V300H4Z" />
        <path className="c2" d="M36 118C38 104 50 98 70 98S104 104 106 120C96 131 82 134 70 134S44 130 36 118Z" />
        <path className="ln" d="M46 119C56 126 84 127 97 119" />
        <path className="sk" d="M45 74C45 96 54 106 70 106S95 96 95 74Z" />
        <path className="h1" d="M43 72H97C98 84 94 94 88 97C78 92 62 92 53 97C46 92 42 84 43 72Z" />
        <path className="c3" d="M42 68C40 40 52 25 70 25S100 40 98 68Z" />
        <path className="c3" d="M38 62C58 55 82 55 102 62L101 79C82 72 58 72 39 79Z" />
        <path className="ln" d="M52 59V74M64 57V72M76 57V72M88 59V74M58 50C58 41 61 35 65 32M82 50C82 41 80 36 77 33" />
      </>
    ),
  },
  // Long wavy hair, all the way down her back.
  [-3]: {
    art: (
      <>
        <path className="c1" d="M12 172C12 142 20 128 42 122H98C120 128 128 142 128 172V300H12Z" />
        <path
          className="h2"
          d="M74 20C48 15 35 36 37 60C38 76 29 84 29 99C29 113 20 121 24 138C28 156 46 160 60 153C76 158 92 154 98 141C106 128 101 116 103 103C105 88 103 74 104 60C106 37 96 24 74 20Z"
        />
        <path className="ln" d="M80 23C66 40 52 52 50 74C49 90 41 100 41 120M82 25C80 48 70 62 69 84C68 100 60 108 60 124M84 25C93 38 92 56 91 72" />
      </>
    ),
  },
  // Leans over to say something to seat -1. Short gray hair, collar up.
  [-2]: {
    lean: 'rotate(15 60 176) translate(7 2)',
    art: (
      <>
        <path className="c3" d="M0 176C-2 140 10 126 36 118L52 108H88L106 117C132 125 142 142 142 176V300H0Z" />
        <path className="sk" d="M38 66C31 62 28 70 32 79C34 85 39 87 43 84ZM102 66C109 62 112 70 108 79C106 85 101 87 97 84Z" />
        <path className="sk" d="M43 60H97C98 84 92 92 90 112C80 118 60 118 50 112C48 92 42 84 43 60Z" />
        <path className="h3" d="M70 24C48 22 37 38 39 60C40 70 44 74 46 84C50 92 56 90 62 93C67 90 73 90 78 93C84 90 90 92 94 84C96 74 100 70 101 60C103 38 92 24 70 24Z" />
        <path className="ln" d="M67 38C61 41 57 47 56 55M71 38C76 40 80 44 82 50M55 66C55 71 56 74 58 78M84 62C85 67 84 71 83 75" />
        <path className="c4" d="M48 104C60 111 80 111 92 104L99 119C82 128 58 128 41 119Z" />
      </>
    ),
  },
  // Big curls.
  [-1]: {
    lean: 'rotate(-7 70 165) translate(4 0)',
    art: (
      <>
        <path className="c4" d="M14 172C14 142 24 128 46 121L58 112H84L98 121C118 128 126 144 126 172V300H14Z" />
        <path className="sk" d="M56 92H84V112C80 122 60 122 56 112Z" />
        <path
          className="h1"
          d="M66 12C56 6 44 12 42 20C31 20 23 30 27 40C17 46 17 59 25 65C20 76 27 88 38 88C41 99 54 103 62 97C70 104 82 102 87 95C98 98 109 90 108 79C118 74 120 60 112 53C117 42 109 30 98 31C96 19 84 12 76 17C73 13 70 12 66 12Z"
        />
        <path className="ln" d="M44 34C51 30 57 34 56 41M70 26C78 23 84 28 82 35M36 58C36 50 44 47 49 52M62 50C69 46 76 50 75 58M90 48C97 46 102 51 100 58M48 74C48 67 56 64 61 69M78 76C80 69 89 69 91 75" />
      </>
    ),
  },
  // Close cut, broad shoulders, tall.
  [1]: {
    lean: 'translate(2 -7)',
    art: (
      <>
        <path className="c1" d="M-4 180C-5 140 6 127 32 119C46 115 50 109 50 100H90C90 109 95 115 110 119C135 127 145 141 144 180V300H-4Z" />
        <path className="sk" d="M40 60C33 55 28 63 31 73C33 81 38 84 43 81ZM100 60C107 55 112 63 109 73C107 81 102 84 97 81Z" />
        <path className="sk" d="M42 52H98C100 76 94 84 92 108C84 117 56 117 48 108C46 84 40 76 42 52Z" />
        <path className="h1" d="M70 19C49 19 39 33 40 52L42 70C45 69 46 73 48 82C55 86 85 86 92 82C94 73 95 69 98 70L100 52C101 33 91 19 70 19Z" />
        <path className="ln" d="M51 96C60 100 80 100 89 96" />
        <path className="ln" d="M42 121C56 128 84 128 98 121" />
      </>
    ),
  },
  // Bun up top, loose strands, earrings.
  [2]: {
    lean: 'rotate(-6 80 172) translate(-3 9)',
    art: (
      <>
        <path className="c2" d="M16 172C17 142 27 130 48 123L60 114H82L94 123C114 130 124 144 124 172V300H16Z" />
        <path className="sk" d="M58 88H83C82 100 83 108 88 116C80 124 62 124 54 116C59 108 59 100 58 88Z" />
        <path className="h2" d="M58 27C52 12 62 1 74 3C88 4 94 17 86 28C82 34 62 35 58 27Z" />
        <path className="h2" d="M71 27C51 26 43 40 44 58C45 74 50 84 58 92C60 97 62 101 64 96C69 99 76 99 79 95C80 101 84 100 85 91C93 84 97 73 97 58C97 40 90 28 71 27Z" />
        <path className="ln" d="M64 12C70 8 78 10 80 17M71 34C60 42 54 54 55 70M72 34C71 50 71 66 71 84M74 34C85 42 88 56 86 70" />
        <path className="gl" d="M44 75V84M98 74V83" />
      </>
    ),
  },
  // Straight bob.
  [3]: {
    lean: 'translate(0 3)',
    art: (
      <>
        <path className="c3" d="M10 172C10 143 20 129 42 122L54 114H86L98 122C120 129 130 143 130 172V300H10Z" />
        <path className="sk" d="M56 88H84V116C78 122 62 122 56 116Z" />
        <path className="h1" d="M68 22C45 21 35 38 34 60C33 76 31 88 29 101C42 107 56 109 70 109S98 107 112 100C109 88 107 76 106 60C104 37 91 23 68 22Z" />
        <path className="ln" d="M60 25C61 42 49 56 46 78M61 25C68 46 64 62 67 84M62 25C84 34 92 52 94 82M82 88C83 94 83 99 82 104" />
      </>
    ),
  },
  // Bald on top, glasses, collar.
  [4]: {
    lean: 'rotate(-5 70 160)',
    art: (
      <>
        <path className="c4" d="M2 176C1 141 12 127 36 119L52 110H88L104 119C128 127 139 141 138 176V300H2Z" />
        <path className="sk" d="M39 62C32 58 28 66 31 75C33 82 38 85 43 82ZM101 62C108 58 112 66 109 75C107 82 102 85 97 82Z" />
        <path className="sk" d="M70 23C50 23 40 38 41 58C42 78 47 88 49 110C58 118 82 118 91 110C93 88 98 78 99 58C100 38 90 23 70 23Z" />
        <path className="h3" d="M41 60C48 64 52 72 60 74H80C88 72 92 64 99 60C100 76 95 84 93 95C80 90 60 90 47 95C45 84 40 76 41 60Z" />
        <path className="c1" d="M46 105C60 112 80 112 94 105L101 120C84 129 56 129 39 120Z" />
      </>
    ),
  },
}

export function Viewer({ seat }: { seat: number }) {
  const p = PEOPLE[seat]
  if (!p) return null
  return (
    <svg className="th-who" viewBox="0 0 140 190" focusable="false">
      <g transform={p.lean}>{p.art}</g>
    </svg>
  )
}

export const audienceCss = `
  .th-who{position:absolute;z-index:-1;left:50%;top:0;width:114.75%;height:auto;margin:-104% 0 0 -57.4%;overflow:visible;}
  .th-who path{stroke:var(--ink);stroke-width:3;stroke-linejoin:round;stroke-linecap:round;}
  .th-who .ln{fill:none;stroke:#5A4E92;stroke-width:2.5;}
  .th-who .gl{fill:none;stroke:#fff;stroke-width:4;}
  .th-who .h1{fill:#17131F;}.th-who .h2{fill:#2C1630;}.th-who .h3{fill:#4A4560;}
  .th-who .sk{fill:#3A2450;}
  .th-who .c1{fill:#1D1838;}.th-who .c2{fill:#33206F;}.th-who .c3{fill:#251B4E;}.th-who .c4{fill:#40204F;}
`
