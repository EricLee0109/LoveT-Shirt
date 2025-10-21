# Container Component

Component wrapper để bao bọc các components khác với các tùy chọn spacing và container.

## Tính năng

- ✅ Spacing linh hoạt: sm, md, lg, xl
- ✅ Option container với max-width và center alignment
- ✅ Polymorphic component (có thể render như bất kỳ HTML element nào)
- ✅ TypeScript support
- ✅ Tailwind CSS integration
- ✅ Các variant shortcuts sẵn có

## Cách sử dụng

### Import
```tsx
import Container, { 
  ContainerSm, 
  ContainerMd, 
  ContainerLg, 
  ContainerXl, 
  PageContainer 
} from '@/components/common/Container';
```

### Sử dụng cơ bản
```tsx
// Container với spacing mặc định (md)
<Container>
  <p>Nội dung của bạn</p>
</Container>

// Container với spacing tùy chỉnh
<Container spacing="lg">
  <p>Nội dung với spacing lớn</p>
</Container>

// Container với option container (max-width + center)
<Container container>
  <p>Nội dung được center và có max-width</p>
</Container>

// Kết hợp cả hai
<Container spacing="xl" container>
  <p>Spacing lớn + container layout</p>
</Container>
```

### Sử dụng với element khác
```tsx
// Render như section thay vì div
<Container as="section" spacing="lg">
  <h2>Section content</h2>
</Container>

// Render như main
<Container as="main" container>
  <h1>Main content</h1>
</Container>
```

### Sử dụng các variant shortcuts
```tsx
// Các variant spacing
<ContainerSm>Small spacing</ContainerSm>
<ContainerMd>Medium spacing</ContainerMd>
<ContainerLg>Large spacing</ContainerLg>
<ContainerXl>Extra large spacing</ContainerXl>

// Page container (container=true)
<PageContainer spacing="lg">
  <h1>Page content</h1>
</PageContainer>
```

### Custom styling
```tsx
<Container 
  spacing="md" 
  container 
  className="bg-gray-100 rounded-lg shadow-md"
>
  <p>Container với custom styling</p>
</Container>
```

## Props

| Prop | Type | Default | Mô tả |
|------|------|---------|-------|
| `children` | `React.ReactNode` | - | Nội dung bên trong container |
| `spacing` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Kích thước spacing |
| `container` | `boolean` | `false` | Bật container layout (max-width + center) |
| `className` | `string` | `''` | CSS classes tùy chỉnh |
| `as` | `keyof JSX.IntrinsicElements` | `'div'` | HTML element để render |

## Spacing Values

| Size | Padding Classes | Mô tả |
|------|----------------|-------|
| `sm` | `px-4 py-2` | Spacing nhỏ |
| `md` | `px-6 py-4` | Spacing trung bình (mặc định) |
| `lg` | `px-8 py-6` | Spacing lớn |
| `xl` | `px-12 py-8` | Spacing rất lớn |

## Container Option

Khi `container={true}`, component sẽ thêm các classes:
- `container` - Tailwind container class
- `mx-auto` - Center alignment
- `max-w-7xl` - Maximum width constraint

## Ví dụ thực tế

### Layout trang
```tsx
function HomePage() {
  return (
    <PageContainer spacing="lg">
      <header>
        <h1>Trang chủ</h1>
      </header>
      
      <ContainerMd as="section">
        <h2>Nội dung chính</h2>
        <p>Lorem ipsum...</p>
      </ContainerMd>
      
      <ContainerSm as="footer">
        <p>Footer content</p>
      </ContainerSm>
    </PageContainer>
  );
}
```

### Card wrapper
```tsx
function ProductCard({ product }) {
  return (
    <Container 
      spacing="md" 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
    >
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
    </Container>
  );
}
```