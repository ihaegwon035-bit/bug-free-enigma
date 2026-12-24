import { useMemo, useState } from 'react'
import { defaultContent, loadContent, resetContent, saveContent } from '../content'
import './EditPage.css'

function Field({ label, value, onChange, multiline = false }) {
  return (
    <label className="edit-field">
      <span>{label}</span>
      {multiline ? (
        <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  )
}

export default function EditPage() {
  const initial = useMemo(() => loadContent(), [])
  const [draft, setDraft] = useState(initial)
  const [status, setStatus] = useState('')

  const update = (section, key, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: { ...prev[section], [key]: value },
    }))
    setStatus('')
  }

  const updateListItem = (section, index, key, value) => {
    setDraft((prev) => {
      const items = prev[section].items.map((item, i) =>
        i === index ? { ...item, [key]: value } : item,
      )
      return { ...prev, [section]: { ...prev[section], items } }
    })
    setStatus('')
  }

  const updateHighlight = (index, key, value) => {
    setDraft((prev) => {
      const highlights = prev.company.highlights.map((item, i) =>
        i === index ? { ...item, [key]: value } : item,
      )
      return { ...prev, company: { ...prev.company, highlights } }
    })
    setStatus('')
  }

  const onSave = (event) => {
    event.preventDefault()
    saveContent(draft)
    setStatus('저장했습니다. 메인 페이지에서 변경 내용을 확인할 수 있습니다.')
  }

  const onReset = () => {
    resetContent()
    setDraft(JSON.parse(JSON.stringify(defaultContent)))
    setStatus('기본 문구로 되돌렸습니다.')
  }

  return (
    <div className="edit-page">
      <header className="edit-top">
        <div className="container edit-top-inner">
          <div>
            <p className="edit-kicker">박스카카오 관리</p>
            <h1>메인 페이지 편집</h1>
            <p>변경 내용은 이 브라우저에만 저장되며, 로그인 없이 사용할 수 있습니다.</p>
          </div>
          <div className="edit-top-actions">
            <a className="btn btn-ghost-dark" href="/">
              메인 페이지 보기
            </a>
            <button type="button" className="btn btn-ghost-dark" onClick={onReset}>
              기본값 복원
            </button>
          </div>
        </div>
      </header>

      <form className="container edit-form" onSubmit={onSave}>
        <section className="edit-card">
          <h2>메인 배너</h2>
          <Field
            label="상단 작은 문구"
            value={draft.hero.eyebrow}
            onChange={(v) => update('hero', 'eyebrow', v)}
          />
          <Field
            label="제목"
            value={draft.hero.title}
            onChange={(v) => update('hero', 'title', v)}
          />
          <Field
            label="제목 아래 한 줄"
            value={draft.hero.subtitleLine}
            onChange={(v) => update('hero', 'subtitleLine', v)}
          />
          <Field
            label="소개 문구"
            value={draft.hero.subtitle}
            onChange={(v) => update('hero', 'subtitle', v)}
            multiline
          />
        </section>

        <section className="edit-card">
          <h2>회사소개</h2>
          <Field
            label="섹션 제목"
            value={draft.company.heading}
            onChange={(v) => update('company', 'heading', v)}
          />
          <Field
            label="섹션 소개"
            value={draft.company.tagline}
            onChange={(v) => update('company', 'tagline', v)}
          />
          <Field
            label="회사명"
            value={draft.company.name}
            onChange={(v) => update('company', 'name', v)}
          />
          <Field
            label="회사 소개 본문"
            value={draft.company.summary}
            onChange={(v) => update('company', 'summary', v)}
            multiline
          />
          {draft.company.highlights.map((item, index) => (
            <div key={`h-${index}`} className="edit-subcard">
              <h3>강조 항목 {index + 1}</h3>
              <Field
                label="제목"
                value={item.title}
                onChange={(v) => updateHighlight(index, 'title', v)}
              />
              <Field
                label="내용"
                value={item.text}
                onChange={(v) => updateHighlight(index, 'text', v)}
                multiline
              />
            </div>
          ))}
        </section>

        <section className="edit-card">
          <h2>제품</h2>
          <Field
            label="섹션 제목"
            value={draft.products.heading}
            onChange={(v) => update('products', 'heading', v)}
          />
          <Field
            label="섹션 소개"
            value={draft.products.intro}
            onChange={(v) => update('products', 'intro', v)}
            multiline
          />
          {draft.products.items.map((item, index) => (
            <div key={item.id || index} className="edit-subcard">
              <h3>제품 {index + 1}</h3>
              <Field
                label="뱃지"
                value={item.badge}
                onChange={(v) => updateListItem('products', index, 'badge', v)}
              />
              <Field
                label="제품명"
                value={item.name}
                onChange={(v) => updateListItem('products', index, 'name', v)}
              />
              <Field
                label="설명"
                value={item.desc}
                onChange={(v) => updateListItem('products', index, 'desc', v)}
                multiline
              />
              <Field
                label="부가 정보"
                value={item.meta}
                onChange={(v) => updateListItem('products', index, 'meta', v)}
              />
            </div>
          ))}
        </section>

        <section className="edit-card">
          <h2>가동설비</h2>
          <Field
            label="섹션 제목"
            value={draft.equipment.heading}
            onChange={(v) => update('equipment', 'heading', v)}
          />
          <Field
            label="섹션 소개"
            value={draft.equipment.intro}
            onChange={(v) => update('equipment', 'intro', v)}
            multiline
          />
          {draft.equipment.items.map((item, index) => (
            <div key={item.id || index} className="edit-subcard">
              <h3>설비 {index + 1}</h3>
              <Field
                label="설비명"
                value={item.name}
                onChange={(v) => updateListItem('equipment', index, 'name', v)}
              />
              <Field
                label="스펙"
                value={item.spec}
                onChange={(v) => updateListItem('equipment', index, 'spec', v)}
              />
              <Field
                label="생산 능력"
                value={item.capacity}
                onChange={(v) => updateListItem('equipment', index, 'capacity', v)}
              />
              <Field
                label="비고"
                value={item.note}
                onChange={(v) => updateListItem('equipment', index, 'note', v)}
              />
            </div>
          ))}
        </section>

        <section className="edit-card">
          <h2>견적문의</h2>
          <Field
            label="섹션 제목"
            value={draft.quote.heading}
            onChange={(v) => update('quote', 'heading', v)}
          />
          <Field
            label="안내 문구"
            value={draft.quote.intro}
            onChange={(v) => update('quote', 'intro', v)}
            multiline
          />
          <Field
            label="접수 완료 제목"
            value={draft.quote.successTitle}
            onChange={(v) => update('quote', 'successTitle', v)}
          />
          <Field
            label="접수 완료 안내"
            value={draft.quote.successText}
            onChange={(v) => update('quote', 'successText', v)}
            multiline
          />
        </section>

        <div className="edit-savebar">
          {status ? <p role="status">{status}</p> : <p>저장하면 메인 페이지에 바로 반영됩니다.</p>}
          <button type="submit" className="btn btn-primary">
            저장하기
          </button>
        </div>
      </form>
    </div>
  )
}
