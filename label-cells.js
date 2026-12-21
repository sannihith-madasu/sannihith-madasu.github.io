// On small screens, tables with class "stack" turn each row into a card.
// This copies each column heading onto its cells so the card can show labels.
{
  for (const c of document.querySelectorAll('.stack td')) {
    let i = 0, p = c;
    while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
}
