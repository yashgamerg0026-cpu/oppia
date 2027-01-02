// Copyright 2026 The Oppia Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS-IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/**
 * @fileoverview Unit tests for the CKEditor loading states of
 * CkEditor4RteComponent.
 */

import {ElementRef, Renderer2} from '@angular/core';
import {fakeAsync, flushMicrotasks} from '@angular/core/testing';

import {ExternalRteSaveService} from 'services/external-rte-save.service';
import {InternetConnectivityService} from 'services/internet-connectivity.service';
import {PageContextService} from 'services/page-context.service';
import {CkEditorCopyContentService} from './ck-editor-copy-content.service';
import {CkEditorLoaderService} from './ck-editor-4-loader.service';
import {CkEditor4RteComponent} from './ck-editor-4-rte.component';

describe('CkEditor4RteComponent loading', () => {
  const ERROR_TEXT = 'The editor could not be loaded.';
  let component: CkEditor4RteComponent;
  let container: HTMLElement;
  let host: HTMLElement;
  let ckEditorLoaderService: jasmine.SpyObj<CkEditorLoaderService>;
  let initializeSpy: jasmine.Spy;
  let resolveLoad: () => void;
  let rejectLoad: () => void;

  // Makes the next call to load() return a promise that the test settles.
  const prepareLoad = (): void => {
    ckEditorLoaderService.load.and.returnValue(
      new Promise<void>((resolve, reject) => {
        resolveLoad = resolve;
        rejectLoad = () => reject(new Error('Failed to load'));
      })
    );
  };

  // The loading element is placed right after the editor, in its parent.
  const getLoadingDiv = (): HTMLElement =>
    host.nextElementSibling as HTMLElement;

  const getRetryButton = (): HTMLButtonElement =>
    getLoadingDiv().querySelector('button') as HTMLButtonElement;

  beforeEach(() => {
    container = document.createElement('div');
    host = document.createElement('ck-editor-4-rte');
    container.appendChild(host);
    document.body.appendChild(container);

    ckEditorLoaderService = jasmine.createSpyObj<CkEditorLoaderService>(
      'CkEditorLoaderService',
      ['load']
    );
    component = new CkEditor4RteComponent(
      {} as CkEditorCopyContentService,
      ckEditorLoaderService,
      {} as PageContextService,
      new ElementRef(host),
      {} as ExternalRteSaveService,
      {} as InternetConnectivityService,
      {} as Renderer2
    );
    initializeSpy = spyOn(component, 'initializeCkEditor');
  });

  afterEach(() => {
    container.remove();
  });

  it('should keep the editor hidden until CKEditor has loaded', fakeAsync(() => {
    prepareLoad();
    component.ngAfterViewInit();

    expect(host.style.display).toBe('none');
    expect(getLoadingDiv().innerText).toBe('Loading...');
    expect(initializeSpy).not.toHaveBeenCalled();

    resolveLoad();
    flushMicrotasks();

    expect(initializeSpy).toHaveBeenCalledTimes(1);
    expect(initializeSpy).toHaveBeenCalledWith(getLoadingDiv());
  }));

  it('should not set up the editor if it is destroyed while loading', fakeAsync(() => {
    prepareLoad();
    component.ngAfterViewInit();
    component.ngOnDestroy();

    resolveLoad();
    flushMicrotasks();

    expect(initializeSpy).not.toHaveBeenCalled();
    expect(host.nextElementSibling).toBeNull();
  }));

  it('should keep the editor hidden and show an error if loading fails', fakeAsync(() => {
    prepareLoad();
    component.ngAfterViewInit();

    rejectLoad();
    flushMicrotasks();

    expect(host.style.display).toBe('none');
    expect(getLoadingDiv().textContent).toContain(ERROR_TEXT);
    expect(getRetryButton().type).toBe('button');
    expect(getRetryButton().innerText).toBe('Try again');
    expect(initializeSpy).not.toHaveBeenCalled();
  }));

  it('should retry loading when the error is clicked', fakeAsync(() => {
    prepareLoad();
    component.ngAfterViewInit();
    rejectLoad();
    flushMicrotasks();

    prepareLoad();
    // A native button can be focused, and Enter or Space activates it.
    const retryButton = getRetryButton();
    retryButton.focus();
    expect(document.activeElement).toBe(retryButton);
    retryButton.click();

    expect(ckEditorLoaderService.load).toHaveBeenCalledTimes(2);
    expect(getLoadingDiv().innerText).toBe('Loading...');

    resolveLoad();
    flushMicrotasks();

    expect(initializeSpy).toHaveBeenCalledTimes(1);
    expect(initializeSpy).toHaveBeenCalledWith(getLoadingDiv());
  }));

  it('should not start loading if the configuration is invalid', () => {
    component.configError = 'Invalid configuration';

    component.ngAfterViewInit();

    expect(ckEditorLoaderService.load).not.toHaveBeenCalled();
    expect(host.nextElementSibling).toBeNull();
  });
});
