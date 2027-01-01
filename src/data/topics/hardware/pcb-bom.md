---
question: 'How do I export a KiCad BOM that shows which parts to leave off the board?'
title: 'Keep DNP parts in a KiCad BOM | Purdue Hackers'
description: 'Export a KiCad bill of materials with every part reference and a DNP column. Check which resistors to fit before you solder at Purdue.'
heading:
  - 'Keep the'
  - 'empty spots'
lead: 'Mark the optional part Do not populate in KiCad and include the DNP column in your bill of materials. Anyone soldering the board can see which pads to leave empty.'
action:
  label: 'Check three resistors'
  href: '#example'
photo: '../../../assets/topics/art/hardware/pcb-bom.webp'
alt: 'Two strips of component tape supply a chip resistor and an integrated circuit. A crossed footprint on the board stays empty.'
jump: 'What goes in the CSV?'
section: 'Three rows'
summary: 'You’ve got three identical resistors and you’re trying a version of the board without R8. We’d give each resistor its own row so a friend can tick them off at the Purdue Hackers soldering bench.'
inset:
  label: 'Check the DNP column'
  text: 'R7 and R9 should each have a blank cell. R8 should say DNP. If you can only find two references in the file, you’ve lost the instruction to skip R8.'
next:
  - label: 'Match the BOM to your placement file'
    href: '/hardware/pcb-assembly/'
  - label: 'Find the soldering bench'
    href: '/hardware/soldering/'
---

### Mark R8 in the schematic

Open R8’s properties in the KiCad 10 Schematic Editor. Check **Do not populate** and leave **Exclude from BOM** unchecked. The first puts an X through R8 on the schematic. The second would drop its row from the export.

### Show every reference

Choose **Tools → Generate Bill of Materials** and open **Edit**. Clear the filter, choose the entire schematic and turn off **Group symbols**. In the gear menu, check **Include 'DNP' Symbols**. Include Reference, Value, Footprint and your manufacturer part number field. Add the [virtual field](https://docs.kicad.org/10.0/en/eeschema/eeschema.html) `${DNP}` and include it too.

### Read the preview

Under **Export**, choose CSV. Look for all three references and a single DNP beside R8. Export the file and keep it with your assembly drawing. If your assembler wants a list of fitted parts only, uncheck **Include 'DNP' Symbols** and export a second file under a different name.
