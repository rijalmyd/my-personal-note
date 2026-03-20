import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: ''
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const title = event.target.value;
    if (title.length <= 50) {
      this.setState({ title });
    }
  }

  onBodyChangeEventHandler(event) {
    this.setState(() => {
      return {
        body: event.target.value,
      }
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();

    if (this.state.body.length < 10) {
      return;
    }

    this.props.addNote(this.state);

    this.setState(() => {
      return {
        title: '',
        body: ''
      }
    });
  }

  render() {
    const { title, body } = this.state;
    const remainingChars = 50 - title.length; 
    const isBodyTooShort = body.length > 0 && body.length < 10;
    const showTitleLimitWarning = remainingChars < 10;
    const remainingCharsClassName = showTitleLimitWarning
      ? "note-input__title__char-limit note-input__title__char-limit--warn"
      : "note-input__title__char-limit"

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {
          isBodyTooShort && (
            <p className='note-input__feedback--error'>
              Isi catatan minimal harus 10 karakter.
            </p>
          )
        }

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid="note-input-form"
        >
          <p
            className={remainingCharsClassName}
            data-testid="note-input-title-remaining"
          >
            Sisa karakter: {remainingChars}
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
