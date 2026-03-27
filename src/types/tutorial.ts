export type StepType = 'message' | 'highlight' | 'wait-click' | 'wait-input'

export interface TutorialStep {
  id: string
  type: StepType
  message: string
  selector?: string
  label?: string
}

export interface Tutorial {
  id: string
  name: string
  description: string
  steps: TutorialStep[]
}
