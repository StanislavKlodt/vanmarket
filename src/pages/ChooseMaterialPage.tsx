import { useMemo, useState } from 'react'
import { products } from '../data/mockData'

const steps = [
  { id: 'object', label: 'Тип объекта', options: ['Дом', 'Баня', 'Хозпостройка', 'Сад'] },
  { id: 'zone', label: 'Зона применения', options: ['Кровля', 'Стены', 'Полы и перекрытия'] },
  { id: 'feature', label: 'Особые требования', options: ['Парозащита', 'Гидроизоляция', 'Утепление', 'Экономичность'] },
]

export function ChooseMaterialPage() {
  const [activeStep, setActiveStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const handleSelect = (stepId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [stepId]: value }))
    if (activeStep < steps.length - 1) setActiveStep(activeStep + 1)
  }

  const recommended = useMemo(() => {
    const choice = answers.zone?.toLowerCase() || ''
    if (!choice) return []
    return products.filter((product) => product.application.some((app) => app.toLowerCase().includes(choice)))
  }, [answers])

  return (
    <main>
      <section className="section">
        <h1>Подобрать материал</h1>
        <p>Простой подбор по шагам помогает определить продукт под задачу.</p>
      </section>
      <section className="section">
        <div style={{ display: 'flex', gap: '0.7rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          {steps.map((step, index) => (
            <button key={step.id} className="button-secondary" disabled={index > activeStep} onClick={() => setActiveStep(index)}>
              {step.label}
            </button>
          ))}
        </div>

        <div className="card-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
          {steps[activeStep].options.map((opt) => (
            <button key={opt} className="card" style={{ cursor: 'pointer', border: answers[steps[activeStep].id] === opt ? '2px solid #0f4f7a' : '1px solid #e1e8ee' }} onClick={() => handleSelect(steps[activeStep].id, opt)}>
              <strong>{opt}</strong>
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Итоги</h2>
        <p>Вы выбрали: {Object.values(answers).join(' → ') || 'не определено'}</p>
        <h3>Рекомендуемые материалы</h3>
        {recommended.length > 0 ? (
          <div className="card-grid">
            {recommended.map((product) => (
              <article key={product.id} className="card">
                <h3>{product.name}</h3>
                <p>{product.brief}</p>
                <span className="small-pill">{product.application.join(', ')}</span>
              </article>
            ))}
          </div>
        ) : (
          <p>Выберите зону применения для рекомендации.</p>
        )}
      </section>
    </main>
  )
}
