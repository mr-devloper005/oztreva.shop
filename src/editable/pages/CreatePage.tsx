'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { taskPageVoices } from '@/editable/content/task-pages.content'
import { PageHero } from '@/editable/sections/PageHero'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const labelClass = 'block text-sm font-semibold'
const fieldClass = `${dc.field} mt-2`
const areaClass = `${dc.field} mt-2 h-auto py-3`

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const enabledTasks = useMemo(() => SITE_CONFIG.tasks.filter((task) => task.enabled), [])
  const [task, setTask] = useState<TaskKey>((enabledTasks[0]?.key || 'article') as TaskKey)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  const copy = pagesContent.create

  if (!session) {
    return (
      <EditableSiteShell>
        <main>
          <PageHero
            title={copy.locked.title}
            intro={copy.locked.description}
            bar={
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/login" className={dc.button.primary}>Log in</Link>
                <Link href="/signup" className={dc.button.onDark}>Create an account</Link>
              </div>
            }
          />
          <div className="h-16" />
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main>
        <PageHero title={copy.hero.title} intro={copy.hero.description} />
        <section className="mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-20">
          <form onSubmit={submit} className="grid gap-5 bg-white p-6 sm:p-10">
            <h2 className="ui-heading text-xl">{copy.formTitle}</h2>
            <label className={labelClass}>Type
              <select className={fieldClass} value={task} onChange={(event) => setTask(event.target.value as TaskKey)}>
                {enabledTasks.map((item) => <option key={item.key} value={item.key}>{taskPageVoices[item.key].headline}</option>)}
              </select>
            </label>
            <label className={labelClass}>Title<input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} required /></label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>Category
                <select className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option value="">No category</option>
                  {CATEGORY_OPTIONS.map((item) => <option key={item.slug} value={item.name}>{item.name}</option>)}
                </select>
              </label>
              <label className={labelClass}>{task === 'pdf' ? 'PDF address' : 'Website'}<input type="url" className={fieldClass} value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://" /></label>
            </div>
            <label className={labelClass}>Image address<input type="url" className={fieldClass} value={image} onChange={(event) => setImage(event.target.value)} placeholder="https://" /></label>
            <label className={labelClass}>Summary<textarea rows={3} className={areaClass} value={summary} onChange={(event) => setSummary(event.target.value)} required /></label>
            <label className={labelClass}>Full text<textarea rows={8} className={areaClass} value={body} onChange={(event) => setBody(event.target.value)} required /></label>
            {created ? (
              <div role="status" className="bg-emerald-50 p-5 text-sm leading-6 text-emerald-900">
                <p className="flex items-center gap-2 font-bold"><CheckCircle2 className="h-5 w-5" aria-hidden="true" /> {copy.successTitle}</p>
                <p className="mt-1">{copy.successNote} <Link href="/contact" className="font-bold underline underline-offset-4">Contact us</Link></p>
              </div>
            ) : null}
            <button type="submit" className={`${dc.button.primary} justify-self-start`}>{copy.submitLabel}</button>
          </form>
        </section>
      </main>
    </EditableSiteShell>
  )
}
