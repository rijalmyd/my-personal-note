function NoteSearch({ searchKeyword, onKeywordChange, onClearKeyword }) {
  return (
    <div className='note-search' data-testid="note-search">
      <input
        className='note-search__input'
        type="text"
        placeholder='Cari berdasarkan judul ...'
        onChange={(event) => onKeywordChange(event.target.value)}
        value={searchKeyword}
        data-testid="note-search-input"
      />
      {searchKeyword.length !== 0 && (
        <button
          className='note-search__clear'
          onClick={onClearKeyword}
        >×</button> 
      )}
    </div>
  );
}

export default NoteSearch;