// lib/receiptGenerator.ts
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { OrderWithItems } from '@/types'

export async function generateReceiptPdf(order: OrderWithItems): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create()
  const page = pdfDoc.addPage([400, 600])

  // Set up fonts
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold)

  // Draw header
  page.drawText('FOOD DELIVERY RECEIPT', {
    x: 50,
    y: 550,
    size: 20,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  // Order information
  page.drawText(`Order #: ${order.id.substring(0, 8)}`, {
    x: 50,
    y: 520,
    size: 12,
    font,
    color: rgb(0, 0, 0)
  })

  page.drawText(`Date: ${new Date(order.createdAt).toLocaleString()}`, {
    x: 50,
    y: 500,
    size: 12,
    font,
    color: rgb(0, 0, 0)
  })

  // Customer information
  page.drawText('Customer:', {
    x: 50,
    y: 470,
    size: 14,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  page.drawText(order.customer.name, {
    x: 50,
    y: 450,
    size: 12,
    font,
    color: rgb(0, 0, 0)
  })

  page.drawText(order.customer.phone, {
    x: 50,
    y: 430,
    size: 12,
    font,
    color: rgb(0, 0, 0)
  })

  // Hotel information
  page.drawText('pharmacy:', {
    x: 50,
    y: 400,
    size: 14,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  page.drawText(order.pharmacy.name, {
    x: 50,
    y: 380,
    size: 12,
    font,
    color: rgb(0, 0, 0)
  })

  page.drawText(order.pharmacy.phone, {
    x: 50,
    y: 360,
    size: 12,
    font,
    color: rgb(0, 0, 0)
  })

  // Items table header
  page.drawText('Item', {
    x: 50,
    y: 330,
    size: 12,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  page.drawText('Qty', {
    x: 250,
    y: 330,
    size: 12,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  page.drawText('Price', {
    x: 300,
    y: 330,
    size: 12,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  page.drawText('Total', {
    x: 350,
    y: 330,
    size: 12,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  // Draw items
  let y = 310
  order.items.forEach((item) => {
    page.drawText(item.menuItem.name, {
      x: 50,
      y,
      size: 10,
      font,
      color: rgb(0, 0, 0)
    })

    page.drawText(item.quantity.toString(), {
      x: 250,
      y,
      size: 10,
      font,
      color: rgb(0, 0, 0)
    })

    page.drawText(`$${item.price.toFixed(2)}`, {
      x: 300,
      y,
      size: 10,
      font,
      color: rgb(0, 0, 0)
    })

    page.drawText(`$${(item.quantity * item.price).toFixed(2)}`, {
      x: 350,
      y,
      size: 10,
      font,
      color: rgb(0, 0, 0)
    })

    if (item.specialInstructions) {
      page.drawText(`Note: ${item.specialInstructions}`, {
        x: 50,
        y: y - 15,
        size: 8,
        font,
        color: rgb(0.5, 0.5, 0.5)
      })
      y -= 20
    }

    y -= 20
  })

  // Draw total
  page.drawText('Total:', {
    x: 300,
    y: y - 30,
    size: 12,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  page.drawText(`$${order.totalAmount.toFixed(2)}`, {
    x: 350,
    y: y - 30,
    size: 12,
    font: boldFont,
    color: rgb(0, 0, 0)
  })

  // Draw verification information
page.drawText(`Verification Code: ${order.receiptHash.substring(0, 8)}`, {
  x: 50,
  y: y - 80,
  size: 12, // Slightly larger for better visibility
  font: boldFont,
  color: rgb(0, 0, 0.5) // Blue-ish for emphasis
});

    page.drawText(order.receiptHash.substring(0, 16), {
      x: 50,
      y: y - 80,
      size: 10,
      font,
      color: rgb(0.5, 0.5, 0.5)
    })

    page.drawText('Scan this code to verify receipt authenticity', {
      x: 50,
      y: y - 100,
      size: 8,
      font,
      color: rgb(0.5, 0.5, 0.5)
    })
  const pdfBytes = await pdfDoc.save()
  return Buffer.from(pdfBytes)
}