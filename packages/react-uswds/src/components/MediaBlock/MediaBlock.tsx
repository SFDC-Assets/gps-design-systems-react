/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';
import React from 'react';
import { safeHtml } from '../../utils/safeHtml';

export interface MediaBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  imgSrc?: string;
  imgAlt?: string;
  heading?: string;
  body?: string;
  headingId?: string;
  children?: ReactNode;
}

export function MediaBlock({
  imgSrc = '',
  imgAlt = '',
  heading = '',
  body = '',
  headingId,
  children,
  className: classNameProp,
  ...rest
}: MediaBlockProps) {
  const className = ['usa-media-block', classNameProp].filter(Boolean).join(' ');
  return (
    <div className={className} {...rest}>
      {imgSrc && (
        <img className="usa-media-block__img" src={imgSrc} alt={imgAlt} />
      )}
      <div className="usa-media-block__body">
        {heading && (
          <h2 id={headingId} className="usa-media-block__heading">
            {heading}
          </h2>
        )}
        {body && <p dangerouslySetInnerHTML={safeHtml(body)} />}
        {children}
      </div>
    </div>
  );
}
