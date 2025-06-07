import '@testing-library/jest-dom'
import { render, screen } from '@/__tests__/utils/test-utils'
import { Button } from './Button'

describe('Button', () => {
  describe('render', () => {
    it('should render button with text', () => {
      render(<Button>Click me</Button>)
      
      const button = screen.getByRole('button', { name: /click me/i })
      expect(button).toBeInTheDocument()
    })
  })

  describe('onClick', () => {
    it('should call onClick handler when clicked', () => {
      const handleClick = jest.fn()
      render(<Button onClick={handleClick}>Click me</Button>)
      
      const button = screen.getByRole('button', { name: /click me/i })
      button.click()
      
      expect(handleClick).toHaveBeenCalledTimes(1)
    })
  })

  describe('disabled state', () => {
    it('should be disabled when disabled prop is true', () => {
      render(<Button disabled>Click me</Button>)
      
      const button = screen.getByRole('button', { name: /click me/i })
      expect(button).toBeDisabled()
    })

    it('should not call onClick when disabled', () => {
      const handleClick = jest.fn()
      render(<Button disabled onClick={handleClick}>Click me</Button>)
      
      const button = screen.getByRole('button', { name: /click me/i })
      button.click()
      
      expect(handleClick).not.toHaveBeenCalled()
    })
  })
})