import React from 'react';
import NoteItem from './NoteItem';

const formatGroupHeader = (groupKey) => {
  if (!groupKey) return '';
  return `📅 ${groupKey}`; 
};

function NotesList({ notes, onDelete, onArchive, dataTestId = 'notes-list', searchKeyword = '' }) {
  const hasNotes = notes.length;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >Tidak ada catatan</p>
      </div>
    );
  }

  const groupedNotes = Object.groupBy(notes, (note) => {
    return new Date(note.createdAt).toLocaleDateString('id-ID', {
      month: 'long',
      year: 'numeric',
    });
  });

  return (
    <div className="notes-list notes-list--grouped" data-testid={dataTestId}>
      {Object.entries(groupedNotes).map(([groupKey, notes]) => (
        <section key={groupKey} data-testid={`${groupKey}-group`} className="notes-group">
          <div className='notes-group__header'>
            <h3 className='notes-group__title'>{formatGroupHeader(groupKey)}</h3>
            <span className='notes-group__count' data-testid={`${groupKey}-group-count`}>{notes.length} catatan</span>
          </div>
          <div className='notes-group__items'>
            {notes.map((note) => (
              <NoteItem
                key={note.id}
                onDelete={onDelete}
                onArchive={onArchive}
                note={note}
                searchKeyword={searchKeyword}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;
