declare module 'qrcode.react' {
  import { FC } from 'react'

  export interface QRCodeSVGProps {
    value: string
    size?: number
    level?: 'L' | 'M' | 'Q' | 'H'
    includeMargin?: boolean
    imageSettings?: {
      src: string
      height: number
      width: number
      excavate: boolean
    }
    className?: string
  }

  export const QRCodeSVG: FC<QRCodeSVGProps>
}
