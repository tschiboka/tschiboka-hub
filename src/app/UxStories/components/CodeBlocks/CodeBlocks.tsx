/* eslint-disable standards/matching-spec -- TODO [0011] check the convention */
import { Code, CodeText, Heading, Main, Paragraph, Pre, Section } from '@common-ux'
import { Screen } from '@shared-components/Screen/Screen'
import { PageSideMenu } from '@shared-components/PageSideMenu'
import { CodeBlocksCode } from './CodeBlocks.code'
import { StoryNav } from '../StoryNav'

type CodeBlocksProps = { path: string }

/**
 * The code story: inline code, block code and their themes.
 *
 * @param props - the page's path, which the story shell takes.
 * @example
 * <CodeBlocks path={path} />
 */
export const CodeBlocks = ({ path }: CodeBlocksProps) => (
    <Screen
        title="tschiboka | Code Blocks"
        path={path}
        variant="app"
        pageName="Projects"
        sideMenu={<PageSideMenu />}
        hasContentNavigator
    >
        <Main>
            <StoryNav />
            <Heading as="h1">Code</Heading>
            <Paragraph>
                The <CodeText>Code</CodeText> component renders syntax-highlighted code blocks: a
                header carrying the file name, the language and a one-click copy button, over a{' '}
                <CodeText>Pre</CodeText> that holds the code itself.
            </Paragraph>
            <Section>
                <Heading as="h2" id="pre">
                    Pre
                </Heading>
                <Paragraph>
                    <CodeText>Pre</CodeText> is the code itself — no header, no copy button. It
                    takes <CodeText>content</CodeText> and <CodeText>language</CodeText>, draws at
                    one of four sizes, and lets <CodeText>isHighlighted</CodeText> decide whether
                    the syntax theme colours it or it stays plain text.
                </Paragraph>
                <Heading as="h3">Highlighted</Heading>
                <Pre language="tsx" content="const x = 42" />
                <Code language="tsx" content={CodeBlocksCode.Pre.highlighted} />
                <Heading as="h3">Plain</Heading>
                <Pre language="json" content={CodeBlocksCode.jsonExample} isHighlighted={false} />
                <Code language="tsx" content={CodeBlocksCode.Pre.plain} />
                <Heading as="h3">Sizes</Heading>
                <Paragraph>
                    <CodeText>xs</CodeText>, <CodeText>sm</CodeText>, <CodeText>md</CodeText> and{' '}
                    <CodeText>lg</CodeText>; <CodeText>md</CodeText> is the default.
                </Paragraph>
                <Pre language="json" content='{ "size": "xs" }' size="xs" />
                <Pre language="json" content='{ "size": "sm" }' size="sm" />
                <Pre language="json" content='{ "size": "md" }' size="md" />
                <Pre language="json" content='{ "size": "lg" }' size="lg" />
                <Code language="tsx" content={CodeBlocksCode.Pre.sizes} />
            </Section>
            <Section>
                <Heading as="h2" id="basic-usage">
                    Basic Usage
                </Heading>
                <Paragraph>
                    At minimum, pass <CodeText>language</CodeText> and <CodeText>content</CodeText>.
                    The component renders the snippet inside a styled container with the language
                    tag in the header.
                </Paragraph>
                <Code language="tsx" content="const x = 42" />
                <Code language="tsx" content={CodeBlocksCode.Basic.minimal} />
            </Section>
            <Section>
                <Heading as="h2" id="file-name">
                    File Name
                </Heading>
                <Paragraph>
                    Pass <CodeText>fileName</CodeText> to display a file name in the header
                    alongside the language tag.
                </Paragraph>
                <Code
                    fileName="utils.ts"
                    language="typescript"
                    content="export const sum = (a: number, b: number) => a + b"
                />
                <Code language="tsx" content={CodeBlocksCode.Basic.withFileName} />
            </Section>
            <Section>
                <Heading as="h2" id="languages">
                    Languages
                </Heading>
                <Paragraph>
                    Any language supported by <CodeText>react-syntax-highlighter</CodeText> works.
                    Here are a few common examples.
                </Paragraph>
                <Heading as="h3">TSX</Heading>
                <Code fileName="Counter.tsx" language="tsx" content={CodeBlocksCode.tsxExample} />
                <Code language="tsx" content={CodeBlocksCode.Languages.tsx} />
                <Heading as="h3">CSS</Heading>
                <Code fileName="card.css" language="css" content={CodeBlocksCode.cssExample} />
                <Code language="tsx" content={CodeBlocksCode.Languages.css} />
                <Heading as="h3">JSON</Heading>
                <Code
                    fileName="package.json"
                    language="json"
                    content={CodeBlocksCode.jsonExample}
                />
                <Code language="tsx" content={CodeBlocksCode.Languages.json} />
                <Heading as="h3">Bash</Heading>
                <Code fileName="build.sh" language="bash" content={CodeBlocksCode.bashExample} />
                <Code language="tsx" content={CodeBlocksCode.Languages.bash} />
            </Section>
            <Section>
                <Heading as="h2" id="copy-to-clipboard">
                    Copy to Clipboard
                </Heading>
                <Paragraph>
                    Click the copy button in the top-right corner of any code block to copy its
                    content to the clipboard. The icon turns to a tick for a moment to confirm it.
                </Paragraph>
                <Code
                    fileName="clipboard-demo.ts"
                    language="typescript"
                    content={`const greeting = 'Try copying this snippet!'`}
                />
                <Code language="tsx" content={CodeBlocksCode.CopyToClipboard.demo} />
            </Section>
            <Section>
                <Heading as="h2" id="accessibility">
                    Accessibility
                </Heading>
                <Paragraph>
                    Use <CodeText>ariaLabel</CodeText> to provide a descriptive label for screen
                    readers.
                </Paragraph>
                <Code
                    ariaLabel="Example of a greeting function"
                    language="typescript"
                    content={`export const greet = (name: string) => \`Hello, \${name}!\``}
                />
                <Code language="tsx" content={CodeBlocksCode.Accessibility.ariaLabel} />
            </Section>
            <Section>
                <Heading as="h2" id="custom-styling">
                    Custom Styling
                </Heading>
                <Paragraph>
                    Override the default look with <CodeText>className</CodeText> or inline{' '}
                    <CodeText>style</CodeText>.
                </Paragraph>
                <Code
                    language="tsx"
                    content={`<Code className="my-custom-code" ... />`}
                    style={{ maxWidth: 600, border: '2px solid var(--accent)' }}
                />
                <Code language="tsx" content={CodeBlocksCode.CustomStyling.className} />
                <Code language="tsx" content={CodeBlocksCode.CustomStyling.style} />
            </Section>
            <Section>
                <Heading as="h2" id="composition">
                    How Code is built
                </Heading>
                <Paragraph>
                    <CodeText>Code</CodeText> adds only the frame: the header with the file name,
                    the language and the copy button, then a <CodeText>Pre</CodeText> beneath it —
                    handed the same <CodeText>content</CodeText>, <CodeText>language</CodeText>,{' '}
                    <CodeText>isHighlighted</CodeText> and <CodeText>size</CodeText>.
                </Paragraph>
                <Code language="tsx" content={CodeBlocksCode.Composition.code} />
            </Section>
        </Main>
    </Screen>
)
