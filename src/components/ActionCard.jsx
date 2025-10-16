import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function ActionCard({
  title,
  icon: Icon,
  placeholder,
  buttonText,
  value,
  onChange,
  onSubmit,
  isLoading,
  variant,
}) {
  return (
    <div className={`rounded-xl p-8 shadow-2xl transition-all duration-300 ${variant === 'default' ? 'bg-primary/5 border border-primary/20 transform hover:scale-[1.02]' : 'bg-card border transform hover:shadow-lg'}`}>
      <h2 className="text-2xl font-bold mb-5 flex items-center justify-center text-center">
        <Icon className={`w-6 h-6 mr-2 ${variant === 'default' ? 'text-primary' : 'text-foreground'}`} />
        {title}
      </h2>
      
      <div className="space-y-4">
        <Input
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onKeyPress={(e) => e.key === 'Enter' && onSubmit()}
          maxLength={title.includes('Code') ? 6 : 50}
          className="h-12 text-center text-base"
        />
        
        <Button 
          onClick={onSubmit} 
          disabled={isLoading || !value.trim()}
          variant={variant}
          className={`w-full h-12 text-lg font-semibold ${variant === 'default' ? 'hover:bg-primary/90' : ''}`}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  )
}