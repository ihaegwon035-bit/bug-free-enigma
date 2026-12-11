import { useState } from 'react'
import { productTypes } from '../data'
import './Quote.css'

const initial = {
  name: '',
  companyName: '',
  phone: '',
  email: '',
  productType: '',
  quantity: '',
  size: '',
  message: '',
}

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = '성함을 입력해 주세요.'
  if (!values.companyName.trim()) errors.companyName = '회사명을 입력해 주세요.'
  if (!values.phone.trim()) {
    errors.phone = '연락처를 입력해 주세요.'
  } else if (!/^[0-9+\-\s()]{9,20}$/.test(values.phone.trim())) {
    errors.phone = '올바른 연락처 형식이 아닙니다.'
  }
  if (!values.email.trim()) {
    errors.email = '이메일을 입력해 주세요.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = '올바른 이메일 형식이 아닙니다.'
  }
  if (!values.productType) errors.productType = '제품 유형을 선택해 주세요.'
  if (!values.quantity.trim()) {
    errors.quantity = '수량을 입력해 주세요.'
  } else if (!/^[0-9,]+$/.test(values.quantity.trim()) || Number(values.quantity.replaceAll(',', '')) < 1) {
    errors.quantity = '수량은 1 이상의 숫자로 입력해 주세요.'
  }
  if (!values.size.trim()) errors.size = '규격(사이즈)을 입력해 주세요.'
  if (!values.message.trim()) {
    errors.message = '문의 내용을 입력해 주세요.'
  } else if (values.message.trim().length < 10) {
    errors.message = '문의 내용을 10자 이상 작성해 주세요.'
  }
  return errors
}

export default function Quote() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }
    setSubmitted(true)
  }

  const onReset = () => {
    setValues(initial)
    setErrors({})
    setSubmitted(false)
  }

  return (
    <section id="quote" className="quote section">
      <div className="container quote-layout">
        <div className="section-head quote-head">
          <h2>견적문의</h2>
          <p>
            제작 수량, 규격, 재질을 알려주시면 담당자가 빠르게 검토 후 연락드립니다.
            아래 항목을 빠짐없이 작성해 주세요.
          </p>
        </div>

        <div className="quote-card">
          {submitted ? (
            <div className="quote-success" role="status">
              <h3>문의가 접수되었습니다</h3>
              <p>
                {values.name}님, 견적 요청을 확인했습니다. 영업일 기준 빠르게 연락드리겠습니다.
              </p>
              <button type="button" className="btn btn-primary" onClick={onReset}>
                새 문의 작성
              </button>
            </div>
          ) : (
            <form className="quote-form" onSubmit={onSubmit} noValidate>
              <div className="field-grid">
                <label className={errors.name ? 'has-error' : ''}>
                  <span>성함 *</span>
                  <input
                    name="name"
                    value={values.name}
                    onChange={onChange}
                    placeholder="홍길동"
                    autoComplete="name"
                  />
                  {errors.name ? <em>{errors.name}</em> : null}
                </label>
                <label className={errors.companyName ? 'has-error' : ''}>
                  <span>회사명 *</span>
                  <input
                    name="companyName"
                    value={values.companyName}
                    onChange={onChange}
                    placeholder="(주)예시컴퍼니"
                    autoComplete="organization"
                  />
                  {errors.companyName ? <em>{errors.companyName}</em> : null}
                </label>
                <label className={errors.phone ? 'has-error' : ''}>
                  <span>연락처 *</span>
                  <input
                    name="phone"
                    value={values.phone}
                    onChange={onChange}
                    placeholder="010-0000-0000"
                    autoComplete="tel"
                  />
                  {errors.phone ? <em>{errors.phone}</em> : null}
                </label>
                <label className={errors.email ? 'has-error' : ''}>
                  <span>이메일 *</span>
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={onChange}
                    placeholder="name@company.com"
                    autoComplete="email"
                  />
                  {errors.email ? <em>{errors.email}</em> : null}
                </label>
                <label className={errors.productType ? 'has-error' : ''}>
                  <span>제품 유형 *</span>
                  <select name="productType" value={values.productType} onChange={onChange}>
                    <option value="">선택해 주세요</option>
                    {productTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.productType ? <em>{errors.productType}</em> : null}
                </label>
                <label className={errors.quantity ? 'has-error' : ''}>
                  <span>수량 *</span>
                  <input
                    name="quantity"
                    value={values.quantity}
                    onChange={onChange}
                    placeholder="예: 1000"
                    inputMode="numeric"
                  />
                  {errors.quantity ? <em>{errors.quantity}</em> : null}
                </label>
                <label className={`full ${errors.size ? 'has-error' : ''}`}>
                  <span>규격(사이즈) *</span>
                  <input
                    name="size"
                    value={values.size}
                    onChange={onChange}
                    placeholder="예: 200 x 150 x 80 mm"
                  />
                  {errors.size ? <em>{errors.size}</em> : null}
                </label>
                <label className={`full ${errors.message ? 'has-error' : ''}`}>
                  <span>문의 내용 *</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={onChange}
                    placeholder="재질, 인쇄, 후가공, 납기 등 요청사항을 적어 주세요."
                  />
                  {errors.message ? <em>{errors.message}</em> : null}
                </label>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  견적 요청 보내기
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
